# Build transcript

## Brief

Write the funniest one-line excuse for being late, 160 characters at most, as a small script that writes that single line as its output.

## Line drafted

> I left early, but my reflection in the lift doors looked so tired I had to go back and apologise to it.

103 characters. The excuse admits leaving early, then derails into politeness toward his own reflection.

## Implementation

Dependency-free Node script using built-in fs/path. Validates non-empty, at most 160 characters, one clean line. A later revision split the write into a writeEntry helper writing entry.txt and output.txt with ./output fallback and round-trip verification.

## Verified

Ran locally with a temporary OUTPUT_DIR; output matches the line at 103 characters, inside the gate.
