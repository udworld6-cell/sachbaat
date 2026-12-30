(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.SachBaatChecker = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  var DEFAULT_THRESHOLD = 1.8;

  /**
   * Lowercase, strip punctuation and extra spaces.
   * Keeps Devanagari letters and matras (combining marks), and removes nukta
   * so that spelling variants such as कमज़ोरी and कमजोरी match each other.
   */
  function normalizeText(input) {
    return String(input == null ? '' : input)
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\u093c\u200c\u200d]/g, '')
      .replace(/[^\p{L}\p{M}\p{N}\s]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(text) {
    var normalized = normalizeText(text);
    return normalized ? normalized.split(' ') : [];
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    var m = a.length;
    var n = b.length;
    if (m === 0) return n;
    if (n === 0) return m;
    var previous = new Array(n + 1);
    var current = new Array(n + 1);
    for (var j = 0; j <= n; j += 1) previous[j] = j;
    for (var i = 1; i <= m; i += 1) {
      current[0] = i;
      for (var k = 1; k <= n; k += 1) {
        var cost = a.charAt(i - 1) === b.charAt(k - 1) ? 0 : 1;
        current[k] = Math.min(
          previous[k] + 1,
          current[k - 1] + 1,
          previous[k - 1] + cost
        );
      }
      var swap = previous;
      previous = current;
      current = swap;
    }
    return previous[n];
  }

  /** Light typo tolerance: at most 1 edit for 5-7 letters, 2 for 8+. */
  function allowedEdits(a, b) {
    var longest = Math.max(a.length, b.length);
    if (longest < 5) return 0;
    return longest >= 8 ? 2 : 1;
  }

  function keywordWeight(tokenCount) {
    if (tokenCount <= 1) return 1;
    if (tokenCount === 2) return 2.4;
    return 2.8 + Math.min(tokenCount - 3, 3) * 0.2;
  }

  function fuzzyPhraseSimilarity(queryTokens, keywordTokens) {
    var k = keywordTokens.length;
    if (k === 0 || k > queryTokens.length) return 0;
    var best = 0;
    for (var start = 0; start <= queryTokens.length - k; start += 1) {
      var total = 0;
      var ok = true;
      for (var i = 0; i < k; i += 1) {
        var q = queryTokens[start + i];
        var target = keywordTokens[i];
        if (q === target) {
          total += 1;
          continue;
        }
        var limit = allowedEdits(q, target);
        if (limit === 0) {
          ok = false;
          break;
        }
        var distance = editDistance(q, target);
        if (distance > limit) {
          ok = false;
          break;
        }
        total += 1 - distance / Math.max(q.length, target.length);
      }
      if (ok) {
        var similarity = total / k;
        if (similarity > best) best = similarity;
      }
    }
    return best;
  }

  function scoreKeyword(paddedQuery, queryTokens, keywordText, useFuzzy) {
    var normalizedKeyword = normalizeText(keywordText);
    if (!normalizedKeyword) return { score: 0, exact: false };
    var keywordTokens = normalizedKeyword.split(' ');
    var weight = keywordWeight(keywordTokens.length);
    if (paddedQuery.indexOf(' ' + normalizedKeyword + ' ') !== -1) {
      return { score: weight, exact: true };
    }
    if (!useFuzzy) return { score: 0, exact: false };
    var similarity = fuzzyPhraseSimilarity(queryTokens, keywordTokens);
    if (similarity <= 0) return { score: 0, exact: false };
    return { score: weight * 0.85 * similarity, exact: false };
  }

  /**
   * Score one claim against a normalized query.
   * Matching uses phrase hits. Longer phrases and exact hits score higher.
   */
  function scoreClaim(query, claim, useFuzzy) {
    if (useFuzzy === undefined) useFuzzy = true;
    var normalizedQuery = normalizeText(query);
    if (!normalizedQuery || !claim) {
      return { claim: claim || null, score: 0, matchedKeywords: [] };
    }
    var queryTokens = normalizedQuery.split(' ');
    var paddedQuery = ' ' + normalizedQuery + ' ';
    var keywordList = []
      .concat(Array.isArray(claim.keywords_hi) ? claim.keywords_hi : [])
      .concat(Array.isArray(claim.keywords_en) ? claim.keywords_en : []);
    var seen = Object.create(null);
    var total = 0;
    var matchedKeywords = [];
    for (var i = 0; i < keywordList.length; i += 1) {
      var raw = keywordList[i];
      if (typeof raw !== 'string') continue;
      var normalizedKeyword = normalizeText(raw);
      if (!normalizedKeyword || seen[normalizedKeyword]) continue;
      seen[normalizedKeyword] = true;
      var hit = scoreKeyword(paddedQuery, queryTokens, normalizedKeyword, useFuzzy);
      if (hit.score > 0) {
        total += hit.score;
        matchedKeywords.push(raw);
      }
    }
    return { claim: claim, score: total, matchedKeywords: matchedKeywords };
  }

  /**
   * Find the best claim for a query. Returns matched: false with score 0
   * when the best result is below the threshold.
   */
  function checkClaim(query, claims, options) {
    if (!Array.isArray(claims)) {
      throw new TypeError('claims must be an array');
    }
    var opts = options || {};
    var threshold = typeof opts.threshold === 'number' ? opts.threshold : DEFAULT_THRESHOLD;
    var useFuzzy = opts.fuzzy !== false;
    var safeQuery = String(query == null ? '' : query).slice(0, 1000);
    var normalizedQuery = normalizeText(safeQuery);
    if (!normalizedQuery) {
      return { matched: false, claim: null, score: 0, matchedKeywords: [], threshold: threshold };
    }
    var best = null;
    for (var i = 0; i < claims.length; i += 1) {
      var result = scoreClaim(safeQuery, claims[i], useFuzzy);
      if (!best || result.score > best.score) best = result;
    }
    if (!best || best.score < threshold) {
      return {
        matched: false,
        claim: null,
        score: best ? Number(best.score.toFixed(3)) : 0,
        matchedKeywords: [],
        threshold: threshold
      };
    }
    return {
      matched: true,
      claim: best.claim,
      score: Number(best.score.toFixed(3)),
      matchedKeywords: best.matchedKeywords,
      threshold: threshold
    };
  }

  return {
    DEFAULT_THRESHOLD: DEFAULT_THRESHOLD,
    normalizeText: normalizeText,
    tokenize: tokenize,
    editDistance: editDistance,
    scoreClaim: scoreClaim,
    checkClaim: checkClaim
  };
});
