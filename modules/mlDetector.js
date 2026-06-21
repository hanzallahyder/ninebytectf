class MLDetector {
  constructor() {
    this.patterns = [
      /[A-Z]{3}[0-9]{3}[A-Z]{3}/,
      /[a-z]{5}[0-9]{2}[a-z]{5}/,
      /[0-9A-F]{8}/
    ];
  }

  async detect(input) {
    const features = this.extractFeatures(input);
    const score = this.calculateScore(features);
    const patternMatch = this.patterns.some(pattern => pattern.test(input));
    
    return score > 0.95 && patternMatch;
  }

  extractFeatures(input) {
    return [
      input.length,
      this.entropy(input),
      this.wordCount(input),
      this.specialCharRatio(input),
      this.digitRatio(input),
      this.uppercaseRatio(input),
      this.sequenceScore(input)
    ];
  }

  entropy(str) {
    const freq = {};
    for (const char of str) {
      freq[char] = (freq[char] || 0) + 1;
    }
    return Object.values(freq).reduce((sum, f) => 
      sum - (f / str.length) * Math.log2(f / str.length), 0);
  }

  wordCount(str) {
    return str.split(/\s+/).length;
  }

  specialCharRatio(str) {
    const special = str.match(/[^a-zA-Z0-9\s]/g) || [];
    return special.length / str.length;
  }

  digitRatio(str) {
    const digits = str.match(/[0-9]/g) || [];
    return digits.length / str.length;
  }

  uppercaseRatio(str) {
    const uppercase = str.match(/[A-Z]/g) || [];
    return uppercase.length / str.length;
  }

  sequenceScore(str) {
    let score = 0;
    for (let i = 0; i < str.length - 1; i++) {
      if (str.charCodeAt(i + 1) === str.charCodeAt(i) + 1) {
        score++;
      }
    }
    return score / str.length;
  }

  calculateScore(features) {
    const weights = [0.1, 0.2, 0.15, 0.15, 0.15, 0.1, 0.15];
    return features.reduce((sum, feature, idx) => 
      sum + feature * weights[idx], 0) / features.length;
  }
}

module.exports = MLDetector;