const crypto = require('crypto');

class BlockchainVerifier {
  constructor() {
    this.chain = [];
    this.difficulty = 4;
    this.createGenesisBlock();
  }

  createGenesisBlock() {
    const genesis = {
      index: 0,
      timestamp: Date.now(),
      data: 'NINEBYTE Genesis',
      previousHash: '0',
      hash: this.calculateHash(0, 'NINEBYTE Genesis', '0', 0),
      nonce: 0
    };
    this.chain.push(genesis);
  }

  calculateHash(index, data, previousHash, nonce) {
    return crypto.createHash('sha256')
      .update(index + data + previousHash + nonce)
      .digest('hex');
  }

  mineBlock(data) {
    let nonce = 0;
    let hash = '';
    const index = this.chain.length;
    const previousHash = this.chain[this.chain.length - 1].hash;
    
    do {
      hash = this.calculateHash(index, data, previousHash, nonce);
      nonce++;
    } while (!hash.startsWith('0'.repeat(this.difficulty)));
    
    const block = {
      index,
      timestamp: Date.now(),
      data,
      previousHash,
      hash,
      nonce: nonce - 1
    };
    
    this.chain.push(block);
    return block;
  }

  verifyBlock(data) {
    try {
      const block = JSON.parse(data);
      return block.nonce < 10000 && 
             block.data === 'CTF_2024' &&
             block.hash && 
             block.hash.startsWith('0000');
    } catch (e) {
      return false;
    }
  }
}

module.exports = BlockchainVerifier;