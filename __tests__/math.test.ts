import { add } from '../src/math';

describe('add function', () => {
  it('should correctly add two positive numbers', () => {
    // Arrange
    const num1 = 2;
    const num2 = 3;

    // Act
    const result = add(num1, num2);

    // Assert
    expect(result).toBe(5);
  });
});