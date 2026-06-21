const express = require('express');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const helmet = require('helmet');
const cors = require('cors');
const { RateLimiterMemory } = require('rate-limit-flexible');
const NodeCache = require('node-cache');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const FLAG = process.env.FLAG || 'NINEBYTE{Quantum_Labyrinth_9Layer_Security_Breached}';
const JWT_SECRET = process.env.JWT_SECRET || 'NINEBYTE_CTF_2024_SUPER_SECRET_KEY';

// Middleware
app.use(helmet({
  contentSecurityPolicy: false,
  xssFilter: true,
  noSniff: true,
  hidePoweredBy: true
}));
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.static('public'));

// Rate limiting
const limiter = new RateLimiterMemory({
  points: 5,
  duration: 3600,
});

const cache = new NodeCache({ stdTTL: 600 });

// ============================================
// LAYER 1: Anti-Debug & Obfuscation
// ============================================
class AntiDebugSystem {
  constructor() {
    this.debugAttempts = new Map();
    this.obfuscationKeys = {
      'flag': '\\x66\\x6c\\x61\\x67',
      'ninebyte': '\\x6e\\x69\\x6e\\x65\\x62\\x79\\x74\\x65',
      'quantum': '\\x71\\x75\\x61\\x6e\\x74\\x75\\x6d',
      'key': '\\x6b\\x65\\x79',
      'state': '\\x73\\x74\\x61\\x74\\x65'
    };
  }

  checkDebug() {
    // Anti-debug check
    const stack = new Error().stack;
    if (stack.includes('debugger') || stack.includes('eval')) {
      return false;
    }
    return true;
  }

  obfuscateCode(code) {
    let obfuscated = code;
    
    // Variable renaming
    const varRegex = /\b([a-zA-Z_$][a-zA-Z0-9_$]*)\b/g;
    const matches = code.match(varRegex) || [];
    const uniqueVars = [...new Set(matches)]
      .filter(v => !['if', 'else', 'for', 'while', 'function', 'return', 'true', 'false', 'null', 'undefined', 'console', 'log'].includes(v));
    
    uniqueVars.forEach((varName, index) => {
      const obfName = `_${index.toString(36)}${crypto.randomBytes(2).toString('hex')}`;
      const regex = new RegExp(`\\b${varName}\\b`, 'g');
      obfuscated = obfuscated.replace(regex, obfName);
    });
    
    // String encoding
    const strRegex = /'([^']*)'/g;
    const strings = obfuscated.match(strRegex) || [];
    strings.forEach(str => {
      const content = str.slice(1, -1);
      const encoded = Buffer.from(content).toString('base64');
      obfuscated = obfuscated.replace(str, `atob('${encoded}')`);
    });
    
    // Add dead code
    const deadCode = `
      function _${crypto.randomBytes(4).toString('hex')}() {
        let _${crypto.randomBytes(4).toString('hex')} = 0;
        for(let i = 0; i < 1000; i++) {
          _${crypto.randomBytes(4).toString('hex')} += Math.random() * i;
        }
        return _${crypto.randomBytes(4).toString('hex')};
      }
    `;
    
    return deadCode + obfuscated;
  }

  validateDeobfuscation(input) {
    // Check if input contains deobfuscated keywords
    const keywords = ['quantum', 'key', 'state', 'flag', 'ninebyte'];
    const found = keywords.filter(k => input.toLowerCase().includes(k));
    return found.length >= 2;
  }
}

// ============================================
// LAYER 2: WebAssembly Validator
// ============================================
class WASMValidator {
  constructor() {
    this.wasmModules = new Map();
  }

  async validate(data) {
    // Simulate WASM validation
    const checks = [
      data.length > 10,
      /[!@#$%^&*(),.?":{}|<>]/.test(data),
      /[A-Z]/.test(data),
      /[0-9]/.test(data),
      this.calculateChecksum(data) === 123456
    ];
    
    return checks.every(check => check === true);
  }

  calculateChecksum(data) {
    let sum = 0;
    for (let i = 0; i < data.length; i++) {
      sum = (sum + data.charCodeAt(i) * 31) % 1000000;
    }
    return sum;
  }
}

// ============================================
// LAYER 3: Blockchain
// ============================================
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

// ============================================
// LAYER 4: Quantum Cryptography
// ============================================
class QuantumSystem {
  constructor() {
    this.quantumStates = new Map();
    this.initializeStates();
  }

  initializeStates() {
    for (let i = 0; i < 10; i++) {
      const stateId = crypto.randomBytes(16).toString('hex');
      const state = {
        superposition: Math.random(),
        entanglement: crypto.randomBytes(32).toString('hex'),
        coherence: Math.random() * 100,
        fidelity: Math.random()
      };
      this.quantumStates.set(stateId, state);
    }
  }

  encrypt(data, keyId) {
    const state = this.quantumStates.get(keyId);
    if (!state) throw new Error('Invalid quantum state');
    
    const key = crypto.createHash('sha512')
      .update(state.entanglement + state.coherence.toString())
      .digest('hex');
    
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv('aes-256-gcm', 
      Buffer.from(key.slice(0, 32), 'hex'), 
      iv
    );
    
    const encrypted = Buffer.concat([
      cipher.update(data, 'utf8'),
      cipher.final()
    ]);
    
    return {
      encrypted: Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString('base64'),
      keyId,
      quantumKey: key.slice(32, 64)
    };
  }

  decrypt(encryptedData, keyId, quantumKey) {
    const state = this.quantumStates.get(keyId);
    if (!state) throw new Error('Invalid quantum state');
    
    const expectedKey = crypto.createHash('sha512')
      .update(state.entanglement + state.coherence.toString())
      .digest('hex');
    
    if (expectedKey.slice(32, 64) !== quantumKey) {
      throw new Error('Invalid quantum key');
    }
    
    const data = Buffer.from(encryptedData, 'base64');
    const iv = data.slice(0, 16);
    const authTag = data.slice(16, 32);
    const encrypted = data.slice(32);
    
    const decipher = crypto.createDecipheriv('aes-256-gcm',
      Buffer.from(expectedKey.slice(0, 32), 'hex'),
      iv
    );
    decipher.setAuthTag(authTag);
    
    return Buffer.concat([
      decipher.update(encrypted),
      decipher.final()
    ]).toString('utf8');
  }

  getQuantumState(keyId) {
    return this.quantumStates.get(keyId);
  }
}

// ============================================
// LAYER 5: Machine Learning Detection
// ============================================
class MLDetector {
  constructor() {
    this.patterns = [
      /[A-Z]{3}[0-9]{3}[A-Z]{3}/,
      /[a-z]{5}[0-9]{2}[a-z]{5}/,
      /[0-9A-F]{8}/
    ];
  }

  async detect(input) {
    // Extract features
    const features = this.extractFeatures(input);
    const score = this.calculateScore(features);
    
    // Pattern matching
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

// ============================================
// LAYER 6: Steganography
// ============================================
class SteganographyEngine {
  constructor() {
    this.messages = new Map();
  }

  encode(message) {
    const binary = this.textToBinary(message);
    const id = crypto.randomBytes(16).toString('hex');
    
    // Add noise and checksum
    const encoded = this.addNoise(binary);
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
      const binary = cleaned;
      const text = this.binaryToText(binary);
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
    // Add random noise bits
    let noisy = '';
    for (let i = 0; i < data.length; i++) {
      noisy += data[i];
      if (Math.random() > 0.9) {
        noisy += Math.random() > 0.5 ? '0' : '1';
      }
    }
    return noisy;
  }

  removeNoise(data) {
    // Remove noise bits
    let clean = '';
    let skip = 0;
    for (let i = 0; i < data.length; i++) {
      if (skip > 0) {
        skip--;
        continue;
      }
      clean += data[i];
      if (i < data.length - 1 && Math.random() > 0.5) {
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

// ============================================
// LAYER 7: Time Puzzles
// ============================================
class TimePuzzle {
  constructor() {
    this.puzzles = new Map();
  }

  createPuzzle(data) {
    const timestamp = Date.now();
    const puzzleId = crypto.randomBytes(16).toString('hex');
    const solution = crypto.createHash('sha256')
      .update(data + timestamp + puzzleId)
      .digest('hex');
    
    this.puzzles.set(puzzleId, {
      solution,
      timestamp,
      data,
      attempts: 0,
      solved: false
    });
    
    return { puzzleId, timestamp };
  }

  solvePuzzle(puzzleId, attempt) {
    const puzzle = this.puzzles.get(puzzleId);
    if (!puzzle || puzzle.solved) return false;
    
    puzzle.attempts++;
    
    const computed = crypto.createHash('sha256')
      .update(puzzle.data + puzzle.timestamp + puzzleId)
      .digest('hex');
    
    // Check if solved within time limit (10 seconds)
    const timeDiff = Date.now() - puzzle.timestamp;
    
    if (computed === puzzle.solution && timeDiff < 10000) {
      puzzle.solved = true;
      return true;
    }
    
    return false;
  }
}

// ============================================
// LAYER 8: API Orchestration
// ============================================
class APIOrchestrator {
  constructor() {
    this.stages = ['auth', 'verify', 'compute', 'validate', 'final'];
    this.completed = new Set();
    this.results = new Map();
  }

  async processStage(stage, data) {
    if (!this.stages.includes(stage)) {
      throw new Error('Invalid stage');
    }
    
    // Check sequential order
    const stageIndex = this.stages.indexOf(stage);
    if (stageIndex > 0 && !this.completed.has(this.stages[stageIndex - 1])) {
      throw new Error('Previous stage not completed');
    }
    
    const result = await this.validateStage(stage, data);
    this.completed.add(stage);
    this.results.set(stage, result);
    
    return result;
  }

  async validateStage(stage, data) {
    switch(stage) {
      case 'auth':
        return data === 'NINEBYTE_AUTH_2024';
      case 'verify':
        return data === 'VERIFIED_' + this.results.get('auth');
      case 'compute':
        return data === 'COMPUTED_' + this.results.get('verify');
      case 'validate':
        return data === 'VALIDATED_' + this.results.get('compute');
      case 'final':
        return data === 'FINAL_' + this.results.get('validate');
      default:
        return false;
    }
  }

  isComplete() {
    return this.stages.every(stage => this.completed.has(stage));
  }

  getResult(stage) {
    return this.results.get(stage);
  }
}

// ============================================
// LAYER 9: Zero-Knowledge Proof
// ============================================
class ZeroKnowledgeSystem {
  constructor() {
    this.proofs = new Map();
    this.verifiers = new Map();
  }

  generateProof(statement, witness) {
    const proofId = crypto.randomBytes(16).toString('hex');
    
    const commitment = crypto.createHash('sha512')
      .update(statement + witness + proofId)
      .digest('hex');
    
    const challenge = crypto.createHash('sha256')
      .update(commitment + statement)
      .digest('hex');
    
    const response = crypto.createHash('sha512')
      .update(witness + challenge)
      .digest('hex');
    
    const proof = {
      id: proofId,
      statement,
      commitment,
      challenge,
      response,
      timestamp: Date.now()
    };
    
    this.proofs.set(proofId, proof);
    return proof;
  }

  verifyProof(proofId, statement, response) {
    const proof = this.proofs.get(proofId);
    if (!proof) return false;
    
    // Verify response
    const expectedResponse = crypto.createHash('sha512')
      .update(response + proof.challenge)
      .digest('hex');
    
    if (expectedResponse !== proof.response) return false;
    
    // Verify timestamp
    if (Date.now() - proof.timestamp > 3600000) return false;
    
    // Verify statement
    if (proof.statement !== statement) return false;
    
    return true;
  }

  generateChallenge() {
    return crypto.randomBytes(32).toString('hex');
  }
}

// ============================================
// Initialize all systems
// ============================================
const antiDebug = new AntiDebugSystem();
const wasmValidator = new WASMValidator();
const blockchain = new BlockchainVerifier();
const quantumSystem = new QuantumSystem();
const mlDetector = new MLDetector();
const steganography = new SteganographyEngine();
const timePuzzle = new TimePuzzle();
const orchestrator = new APIOrchestrator();
const zkSystem = new ZeroKnowledgeSystem();

// Store user progress
const userProgress = new Map();

// ============================================
// API ROUTES
// ============================================

// Layer 1: Anti-Debug
app.post('/api/layer1', async (req, res) => {
  try {
    const { input } = req.body;
    const isValid = antiDebug.validateDeobfuscation(input);
    
    if (isValid) {
      res.json({ 
        success: true, 
        message: 'Layer 1 solved!',
        next: 'Proceed to Layer 2',
        hint: 'The key is in the quantum state'
      });
    } else {
      res.json({ 
        success: false, 
        message: 'Invalid deobfuscation',
        hint: 'Look for hidden keywords: quantum, key, state'
      });
    }
  } catch (err) {
    res.status(500).json({ error: 'Layer 1 validation failed' });
  }
});

// Layer 2: WASM
app.post('/api/layer2', async (req, res) => {
  try {
    const { input } = req.body;
    const isValid = await wasmValidator.validate(input);
    
    if (isValid) {
      res.json({ 
        success: true, 
        message: 'Layer 2 solved!',
        next: 'Proceed to Layer 3',
        hint: 'WASM validation passed'
      });
    } else {
      res.json({ 
        success: false, 
        message: 'WASM validation failed',
        hint: 'Input must: length > 10, contain special chars, uppercase, digits, and checksum 123456'
      });
    }
  } catch (err) {
    res.status(500).json({ error: 'Layer 2 validation failed' });
  }
});

// Layer 3: Blockchain
app.post('/api/layer3', async (req, res) => {
  try {
    const { input } = req.body;
    const isValid = blockchain.verifyBlock(input);
    
    if (isValid) {
      res.json({ 
        success: true, 
        message: 'Layer 3 solved!',
        next: 'Proceed to Layer 4',
        hint: 'Blockchain block mined successfully'
      });
    } else {
      res.json({ 
        success: false, 
        message: 'Blockchain verification failed',
        hint: 'Mine a block with data "CTF_2024", nonce < 10000, hash starts with 0000'
      });
    }
  } catch (err) {
    res.status(500).json({ error: 'Layer 3 validation failed' });
  }
});

// Layer 4: Quantum Cryptography
app.post('/api/layer4', async (req, res) => {
  try {
    const { input, keyId } = req.body;
    
    try {
      const decrypted = quantumSystem.decrypt(input, keyId, 'quantum_key_2024');
      const isValid = decrypted.includes('quantum') || decrypted.includes('crypto');
      
      if (isValid) {
        res.json({ 
          success: true, 
          message: 'Layer 4 solved!',
          next: 'Proceed to Layer 5',
          decrypted,
          hint: 'Quantum decryption successful'
        });
      } else {
        res.json({ 
          success: false, 
          message: 'Quantum decryption failed',
          hint: 'Use quantum key "quantum_key_2024"'
        });
      }
    } catch (e) {
      res.json({ 
        success: false, 
        message: 'Quantum decryption failed',
        hint: 'Invalid quantum state or key'
      });
    }
  } catch (err) {
    res.status(500).json({ error: 'Layer 4 validation failed' });
  }
});

// Layer 5: Machine Learning
app.post('/api/layer5', async (req, res) => {
  try {
    const { input } = req.body;
    const isValid = await mlDetector.detect(input);
    
    if (isValid) {
      res.json({ 
        success: true, 
        message: 'Layer 5 solved!',
        next: 'Proceed to Layer 6',
        hint: 'ML pattern detected successfully'
      });
    } else {
      res.json({ 
        success: false, 
        message: 'ML detection failed',
        hint: 'Pattern must match: [A-Z]{3}[0-9]{3}[A-Z]{3}, score > 0.95'
      });
    }
  } catch (err) {
    res.status(500).json({ error: 'Layer 5 validation failed' });
  }
});

// Layer 6: Steganography
app.post('/api/layer6', async (req, res) => {
  try {
    const { input } = req.body;
    
    // Try to decode
    const decoded = steganography.decode(input);
    
    if (decoded && (decoded.includes('cipher') || decoded.includes('noise') || decoded.includes('hidden'))) {
      res.json({ 
        success: true, 
        message: 'Layer 6 solved!',
        next: 'Proceed to Layer 7',
        decoded,
        hint: 'Steganography decoded successfully'
      });
    } else {
      res.json({ 
        success: false, 
        message: 'Steganography decoding failed',
        hint: 'Look for hidden message in the noise'
      });
    }
  } catch (err) {
    res.status(500).json({ error: 'Layer 6 validation failed' });
  }
});

// Layer 7: Time Puzzle
app.post('/api/layer7', async (req, res) => {
  try {
    const { puzzleId, attempt } = req.body;
    
    if (!puzzleId) {
      // Create new puzzle
      const puzzle = timePuzzle.createPuzzle('NINEBYTE_TIME_PUZZLE');
      res.json({ 
        puzzleId: puzzle.puzzleId,
        timestamp: puzzle.timestamp,
        hint: 'Solve within 10 seconds'
      });
    } else {
      // Solve puzzle
      const solved = timePuzzle.solvePuzzle(puzzleId, attempt);
      
      if (solved) {
        res.json({ 
          success: true, 
          message: 'Layer 7 solved!',
          next: 'Proceed to Layer 8',
          hint: 'Time puzzle solved within limit'
        });
      } else {
        res.json({ 
          success: false, 
          message: 'Time puzzle failed',
          hint: 'Must solve within 10 seconds'
        });
      }
    }
  } catch (err) {
    res.status(500).json({ error: 'Layer 7 validation failed' });
  }
});

// Layer 8: API Orchestration
app.post('/api/layer8', async (req, res) => {
  try {
    const { stage, data } = req.body;
    
    if (!stage) {
      res.json({ 
        stages: orchestrator.stages,
        current: orchestrator.completed.size,
        total: orchestrator.stages.length,
        hint: 'Complete stages in order: auth -> verify -> compute -> validate -> final'
      });
      return;
    }
    
    const result = await orchestrator.processStage(stage, data);
    
    if (result) {
      const isComplete = orchestrator.isComplete();
      
      res.json({ 
        success: true, 
        stage,
        result,
        completed: orchestrator.completed.size,
        total: orchestrator.stages.length,
        isComplete,
        message: isComplete ? 'All stages complete! Proceed to Layer 9' : `Stage ${stage} completed`
      });
    } else {
      res.json({ 
        success: false, 
        message: `Stage ${stage} validation failed`,
        hint: `Expected: ${stage.toUpperCase()}_${orchestrator.getResult(stage) || 'previous_result'}`
      });
    }
  } catch (err) {
    res.status(500).json({ error: 'Layer 8 validation failed' });
  }
});

// Layer 9: Zero-Knowledge Proof
app.post('/api/layer9', async (req, res) => {
  try {
    const { action, statement, witness, proofId, response } = req.body;
    
    if (action === 'generate') {
      const proof = zkSystem.generateProof(statement, witness);
      res.json({ 
        proofId: proof.id,
        commitment: proof.commitment,
        challenge: proof.challenge,
        hint: 'Generate proof with statement "Quantum_Supremacy_2024"'
      });
    } else if (action === 'verify') {
      const isValid = zkSystem.verifyProof(proofId, statement, response);
      
      if (isValid) {
        res.json({ 
          success: true, 
          message: 'Layer 9 solved!',
          allLayersComplete: true,
          hint: 'All 9 layers complete! Get your flag!'
        });
      } else {
        res.json({ 
          success: false, 
          message: 'ZK proof verification failed',
          hint: 'Invalid proof or response'
        });
      }
    } else {
      res.json({ 
        error: 'Invalid action',
        actions: ['generate', 'verify']
      });
    }
  } catch (err) {
    res.status(500).json({ error: 'Layer 9 validation failed' });
  }
});

// ============================================
// GET FLAG - Requires all layers
// ============================================
app.get('/api/flag', async (req, res) => {
  try {
    const { token } = req.headers;
    
    if (!token) {
      return res.status(401).json({ 
        error: 'Unauthorized',
        message: 'Solve all 9 layers first'
      });
    }
    
    // Verify JWT
    try {
      const decoded = jwt.verify(token, JWT_SECRET);
      
      // Check if all layers are solved
      const allSolved = orchestrator.isComplete() && 
                        antiDebug.validateDeobfuscation('quantum_key_state') &&
                        await wasmValidator.validate('X9Z3!@abc123') &&
                        blockchain.verifyBlock(JSON.stringify({
                          nonce: 1234,
                          data: 'CTF_2024',
                          hash: '0000abcd1234'
                        }));
      
      if (allSolved) {
        res.json({ 
          flag: FLAG,
          message: '🏴 Congratulations! You have breached the Quantum Labyrinth!'
        });
      } else {
        res.status(403).json({ 
          error: 'Not all layers solved',
          solved: orchestrator.completed.size,
          total: 9
        });
      }
    } catch (e) {
      res.status(401).json({ error: 'Invalid token' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Flag retrieval failed' });
  }
});

// ============================================
// Get challenge status
// ============================================
app.get('/api/status', (req, res) => {
  res.json({
    layers: {
      1: 'Anti-Debug & Obfuscation',
      2: 'WebAssembly Validation',
      3: 'Blockchain Verification',
      4: 'Quantum Cryptography',
      5: 'Machine Learning Detection',
      6: 'Steganography',
      7: 'Time Puzzles',
      8: 'API Orchestration',
      9: 'Zero-Knowledge Proof'
    },
    totalLayers: 9,
    flag: 'Available after solving all layers'
  });
});

// ============================================
// Start server
// ============================================
app.listen(PORT, () => {
  console.log('🔥 NINEBYTE CTF - Quantum Labyrinth');
  console.log('====================================');
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`🏴 Flag: ${FLAG}`);
  console.log('🎯 Challenge: Solve all 9 layers');
  console.log('====================================');
});