// Usage : npm run coder -- "07 00 00 00 00"
const t = process.argv.slice(2).join(' ');
console.log(Buffer.from([...t].reverse().join(''), 'utf8').toString('base64'));
