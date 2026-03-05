export interface Logo {
  id: number;
  service: string;
  art: string[];       // lines of ASCII art (no color codes, no service name text)
  colorName: string;   // chalk color name
  options: [string, string, string, string]; // A B C D
  correctOption: 'A' | 'B' | 'C' | 'D';
}

export const LOGOS: Logo[] = [
  {
    // S3 — green hexagon with a bucket/funnel shape inside
    id: 0,
    service: 'S3',
    colorName: 'green',
    art: [
      '    ╱‾‾‾‾‾‾‾╲    ',
      '   ╱         ╲   ',
      '  │  ╭─────╮  │  ',
      '  │  │     │  │  ',
      '  │   ╲   ╱   │  ',
      '   ╲    ╲╱    ╱  ',
      '    ╲___╱‾╲__╱   ',
    ],
    options: ['S3', 'EBS', 'EFS', 'Glacier'],
    correctOption: 'A',
  },
  {
    // EC2 — orange square with a CPU/chip grid pattern
    id: 1,
    service: 'EC2',
    colorName: 'yellow',
    art: [
      ' ┌───────────────┐ ',
      ' │  ┌─────────┐  │ ',
      ' │  │ ▪ ▪ ▪ ▪ │  │ ',
      ' │  │ ▪ ▪ ▪ ▪ │  │ ',
      ' │  │ ▪ ▪ ▪ ▪ │  │ ',
      ' │  └─────────┘  │ ',
      ' └───────────────┘ ',
    ],
    options: ['ECS', 'EC2', 'Lightsail', 'Fargate'],
    correctOption: 'B',
  },
  {
    // Lambda — orange square with the λ symbol (this IS the logo mark)
    id: 2,
    service: 'Lambda',
    colorName: 'yellow',
    art: [
      '  ╔═══════════╗  ',
      '  ║           ║  ',
      '  ║  ╲        ║  ',
      '  ║   ╲       ║  ',
      '  ║    ╲──╮   ║  ',
      '  ║  λ  ╲ ╲   ║  ',
      '  ╚═══════════╝  ',
    ],
    options: ['Step Functions', 'EventBridge', 'Lambda', 'Batch'],
    correctOption: 'C',
  },
  {
    // DynamoDB — blue stacked horizontal tablets (NoSQL table visual)
    id: 3,
    service: 'DynamoDB',
    colorName: 'blue',
    art: [
      '  ╭─────────────╮  ',
      '  ╰─────────────╯  ',
      '  ╭─────────────╮  ',
      '  │░░░░░░░░░░░░░│  ',
      '  ╰─────────────╯  ',
      '  ╭─────────────╮  ',
      '  ╰─────────────╯  ',
    ],
    options: ['RDS', 'Redshift', 'Aurora', 'DynamoDB'],
    correctOption: 'D',
  },
  {
    // RDS — blue single tall cylinder (relational database)
    id: 4,
    service: 'RDS',
    colorName: 'blue',
    art: [
      '    ╭─────────╮    ',
      '    │░░░░░░░░░│    ',
      '    │░░░░░░░░░│    ',
      '    │─────────│    ',
      '    │░░░░░░░░░│    ',
      '    │░░░░░░░░░│    ',
      '    ╰─────────╯    ',
    ],
    options: ['RDS', 'ElastiCache', 'Neptune', 'DocumentDB'],
    correctOption: 'A',
  },
  {
    // CloudFront — purple globe with distribution edges (CDN)
    id: 5,
    service: 'CloudFront',
    colorName: 'magenta',
    art: [
      '  ──●──────────●──  ',
      ' ╱    ╲      ╱    ╲ ',
      '●  ╭───●────●───╮  ●',
      ' ╲ │   │    │   │ ╱ ',
      '  ─●───●────●───●─  ',
      ' ╱    ╱      ╲    ╲ ',
      '  ──●──────────●──  ',
    ],
    options: ['CloudFront', 'Global Accelerator', 'API Gateway', 'WAF'],
    correctOption: 'A',
  },
  {
    // VPC — purple dashed boundary enclosing two subnets
    id: 6,
    service: 'VPC',
    colorName: 'magenta',
    art: [
      ' ╔ ─ ─ ─ ─ ─ ─ ─ ╗ ',
      ' ║ ┌────┐  ┌────┐ ║ ',
      '   │    │  │    │   ',
      ' ║ │    │  │    │ ║ ',
      '   └──┬─┘  └─┬──┘   ',
      ' ║    └──┬───┘    ║ ',
      ' ╚ ─ ─ ─│─ ─ ─ ─ ╝ ',
    ],
    options: ['Subnet', 'VPC', 'Transit Gateway', 'Direct Connect'],
    correctOption: 'B',
  },
  {
    // IAM — red square with a person/user silhouette (badge)
    id: 7,
    service: 'IAM',
    colorName: 'red',
    art: [
      '  ┌─────────────┐  ',
      '  │    (   )    │  ',
      '  │     ───     │  ',
      '  │   /     \   │  ',
      '  │  /       \  │  ',
      '  │ /─────────\ │  ',
      '  └─────────────┘  ',
    ],
    options: ['Cognito', 'Organizations', 'IAM', 'SSO'],
    correctOption: 'C',
  },
  {
    // CloudWatch — red square with a waveform/metrics graph
    id: 8,
    service: 'CloudWatch',
    colorName: 'red',
    art: [
      '  ╭───────────────╮  ',
      '  │               │  ',
      '  │    ╱╲         │  ',
      '  │   ╱  ╲   ╱╲   │  ',
      '  │──╱────╲─╱──╲──│  ',
      '  │        ╲╱    ╲ │  ',
      '  ╰───────────────╯  ',
    ],
    options: ['X-Ray', 'CloudTrail', 'Config', 'CloudWatch'],
    correctOption: 'D',
  },
  {
    // SNS — red broadcast/notification fan radiating outward
    id: 9,
    service: 'SNS',
    colorName: 'red',
    art: [
      ' ●                  ',
      '  ╲  ●              ',
      '   ╲  ╲  ╔══════╗  ',
      '    ╲  ╲─║  ( ) ║  ',
      '   ╱  ╱  ╚══════╝  ',
      '  ╱  ●              ',
      ' ●                  ',
    ],
    options: ['SES', 'SNS', 'SQS', 'EventBridge'],
    correctOption: 'B',
  },
  {
    // SQS — red conveyor/queue of message blocks left-to-right
    id: 10,
    service: 'SQS',
    colorName: 'red',
    art: [
      '                    ',
      ' ┌──┐ ┌──┐ ┌──┐    ',
      ' │  │ │  │ │  │ ──▶',
      ' │  │ │  │ │  │    ',
      ' └──┘ └──┘ └──┘    ',
      '                    ',
      ' ──▶──▶──▶──▶──▶── ',
    ],
    options: ['SQS', 'Kinesis', 'MQ', 'SNS'],
    correctOption: 'A',
  },
  {
    // Route 53 — purple globe with orbit arc and "53" port number (it IS the name)
    id: 11,
    service: 'Route 53',
    colorName: 'magenta',
    art: [
      '    ╭─────────╮    ',
      '   ╱ ─ ─   ─ ─ ╲  ',
      '  │  ╭───────╮  │  ',
      '  │  │       │  │  ',
      '  │  ╰───────╯  │  ',
      '   ╲ ─ ─   ─ ─ ╱  ',
      '    ╰─────────╯    ',
    ],
    options: ['Route 53', 'CloudMap', 'Global Accelerator', 'API Gateway'],
    correctOption: 'A',
  },
  {
    // ElastiCache — red square with a lightning bolt (speed/cache)
    id: 12,
    service: 'ElastiCache',
    colorName: 'red',
    art: [
      '  ╔═════════════╗  ',
      '  ║     ╱       ║  ',
      '  ║    ╱        ║  ',
      '  ║   ╱─────    ║  ',
      '  ║        ╲    ║  ',
      '  ║         ╲   ║  ',
      '  ╚═════════════╝  ',
    ],
    options: ['MemoryDB', 'DAX', 'ElastiCache', 'RDS Proxy'],
    correctOption: 'C',
  },
  {
    // Kinesis — blue streaming arrows converging then fanning out
    id: 13,
    service: 'Kinesis',
    colorName: 'blue',
    art: [
      ' ──▶╮         ╭──▶ ',
      ' ──▶│         │──▶ ',
      ' ──▶┤  ╔═══╗  ├──▶ ',
      ' ──▶│  ║   ║  │──▶ ',
      ' ──▶┤  ╚═══╝  ├──▶ ',
      ' ──▶│         │──▶ ',
      ' ──▶╯         ╰──▶ ',
    ],
    options: ['Kinesis', 'MSK', 'Data Pipeline', 'Glue'],
    correctOption: 'A',
  },
  {
    // ECS — orange overlapping container squares (stacked boxes)
    id: 14,
    service: 'ECS',
    colorName: 'yellow',
    art: [
      '  ┌────┐            ',
      '  │  ┌─┴──┐         ',
      '  │  │  ┌─┴──┐      ',
      '  └──┤  │    │      ',
      '     └──┤    │      ',
      '        └────┘      ',
      '                    ',
    ],
    options: ['EKS', 'Fargate', 'ECS', 'App Runner'],
    correctOption: 'C',
  },
];
