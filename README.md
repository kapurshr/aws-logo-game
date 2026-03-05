# AWS Logo Guessing Game

A competitive two-team CLI game where players identify AWS service logos rendered as ASCII art.

## How to Play

Two teams take turns identifying AWS service logos. Each round shows an ASCII art logo with 4 multiple-choice options. Teams have 30 seconds to confer, then the active team picks A, B, C, or D. A wrong answer gives the other team a steal opportunity.

- **Odd rounds:** Team A answers first
- **Even rounds:** Team B answers first
- **Correct answer:** +1 point, no steal
- **Wrong answer:** Other team gets a steal attempt
- **Pass:** No steal offered
- **15 rounds total**

## Setup

```bash
npm install
npm start
```

## Services Included

S3, EC2, Lambda, DynamoDB, RDS, CloudFront, VPC, IAM, CloudWatch, SNS, SQS, Route 53, ElastiCache, Kinesis, ECS

## Features

- ASCII art logos (no service names shown — purely visual)
- 30-second countdown timer per round
- Steal mechanic for wrong answers
- Game state auto-saved to `game-state.json` (resume on restart)
- Final results table with round-by-round breakdown

## Tech

Node.js + TypeScript, chalk, readline. No framework.
