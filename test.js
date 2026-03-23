#!/usr/bin/env node

const { execSync } = require('child_process');

console.log('🧪 Running Weather CLI tests...\n');

// Test 1: Check if help command works
try {
  const helpOutput = execSync('./index.js --help', { encoding: 'utf8' });
  if (helpOutput.includes('weather') && helpOutput.includes('Get current weather')) {
    console.log('✅ Help command works correctly');
  } else {
    console.log('❌ Help command output is incorrect');
  }
} catch (error) {
  console.log('❌ Help command failed:', error.message);
}

// Test 2: Check if list command works
try {
  const listOutput = execSync('./index.js list', { encoding: 'utf8' });
  if (listOutput.includes('Available cities') && listOutput.includes('New York')) {
    console.log('✅ List command works correctly');
  } else {
    console.log('❌ List command output is incorrect');
  }
} catch (error) {
  console.log('❌ List command failed:', error.message);
}

// Test 3: Check if current command works with valid city
try {
  const currentOutput = execSync('./index.js current "new york"', { encoding: 'utf8' });
  if (currentOutput.includes('Current weather in New York') && currentOutput.includes('Temperature')) {
    console.log('✅ Current weather command works correctly');
  } else {
    console.log('❌ Current weather command output is incorrect');
  }
} catch (error) {
  console.log('❌ Current weather command failed:', error.message);
}

// Test 4: Check if current command handles invalid city
try {
  const invalidOutput = execSync('./index.js current "invalidcity"', { encoding: 'utf8' });
  if (invalidOutput.includes('not found') && invalidOutput.includes('Available cities')) {
    console.log('✅ Invalid city handling works correctly');
  } else {
    console.log('❌ Invalid city handling is incorrect');
  }
} catch (error) {
  console.log('❌ Invalid city handling failed:', error.message);
}

console.log('\n🎉 All tests completed!');