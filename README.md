# Weather CLI

A simple command-line tool to get current weather information for major cities around the world.

## Features

- Get current weather for major cities
- No API key required (uses Open-Meteo API)
- Clean, easy-to-read output
- Works offline after installation

## Installation

```bash
npm install -g
```

Or run directly:
```bash
node index.js <command>
```

## Usage

### Get current weather for a city

```bash
weather current "new york"
weather current london
weather current tokyo
```

### List available cities

```bash
weather list
```

### Get help

```bash
weather help
```

## Available Cities

- New York
- London
- Tokyo
- Paris
- Sydney
- Berlin
- Moscow
- Beijing
- Mumbai
- São Paulo

## Examples

```bash
# Get weather for New York
weather current "new york"

# List all available cities
weather list

# Show help
weather help
```

## API

This tool uses the Open-Meteo API (https://open-meteo.com) which provides weather data without requiring an API key.

## License

MIT