// react-scripts starts another Node process; pass the option to that child too.
process.env.NODE_OPTIONS = [process.env.NODE_OPTIONS, '--openssl-legacy-provider']
  .filter(Boolean).join(' ');
process.argv[2] = process.argv[2] || 'start';
require('react-scripts/bin/react-scripts');
