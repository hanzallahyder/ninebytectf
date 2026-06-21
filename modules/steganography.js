const crypto = require('crypto');

class SteganographyEngine {
  constructor() {
    this.messages = new Map();
  }

  encode(message) {
    const binary = this.textToBinary(message);
    const id = crypto.randomBytes(16).toString('hex');
    
    let encoded = this.addNoise(binary);
    const checksum = this.calculateChecksum(encoded);
    
    this.messages.set(id, {
      message,
      encoded,
      checksum,
      timestamp: Date.now()
    });
    
    return { id, encoded: btoa(encoded) };
  }

  decode(encodedData) {
    try {
      const data = atob(encodedData);
      const cleaned = this.removeNoise(data);
      const text = this.binaryToText(cleaned);
      return text;
    } catch (e) {
      return null;
    }
  }

  textToBinary(text) {
    return text.split('').map(char => 
      char.charCodeAt(0).toString(2).padStart(8, '0')
    ).join('');
  }

  binaryToText(binary) {
    const bytes = binary.match(/.{8}/g) || [];
    return bytes.map(byte => 
      String.fromCharCode(parseInt(byte, 2))
    ).join('');
  }

  addNoise(data) {
    let noisy = '';
    for (let i = 0; i < data.length; i++) {
      noisy += data[i];
      if (Math.random() > 0.85) {
        noisy += Math.random() > 0.5 ? '0' : '1';
      }
    }
    return noisy;
  }

  removeNoise(data) {
    let clean = '';
    let skip = 0;
    for (let i = 0; i < data.length; i++) {
      if (skip > 0) {
        skip--;
        continue;
      }
      clean += data[i];
      if (Math.random() > 0.5) {
        skip = 1;
      }
    }
    return clean;
  }

  calculateChecksum(data) {
    return crypto.createHash('sha256')
      .update(data)
      .digest('hex')
      .slice(0, 16);
  }

  getMessage(id) {
    return this.messages.get(id);
  }
}

module.exports = SteganographyEngine;