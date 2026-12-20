// tests/sedgeblock.test.js
/**
 * Tests for sedgeblock module
 */

const { sedgeblock } = require('../src/sedgeblock');

describe('sedgeblock', () => {
    let instance;

    beforeEach(() => {
        instance = new sedgeblock({ verbose: false });
    });

    test('should create instance with default config', () => {
        expect(instance).toBeDefined();
        expect(instance.timeout).toBe(30000);
        expect(instance.maxRetries).toBe(3);
    });

    test('should execute successfully', async () => {
        const result = await instance.execute();
        expect(result.success).toBe(true);
        expect(result.message).toBeTruthy();
    });

    test('should process data', async () => {
        const result = await instance.process();
        expect(result.processed).toBe(true);
    });
});
