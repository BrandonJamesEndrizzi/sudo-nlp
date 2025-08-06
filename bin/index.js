#!/usr/bin/env node

const { Command } = require('commander');
const parser = require('../lib/parser');

const program = new Command();

program
  .name('sudo-nlp')
  .description('Natural language shell command generator')
  .argument('<input>', 'natural language command')
  .action((input) => {
    const result = parser.generateCommand(input);
    console.log(`\nInput: ${input}`);
    console.log(`Generated Shell Command: ${result.command}`);
    console.log(`Explanation: ${result.explanation}`);
  });

program.parse(process.argv);