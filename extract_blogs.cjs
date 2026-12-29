const fs = require('fs');
const { blogs } = require('./src/data/blogs.js');

// Filter July and earlier blogs
const cutoff = new Date('2025-08-01');
const olderBlogs = blogs.filter(b => new Date(b.date) < cutoff);

console.log(`Total blogs: ${blogs.length}`);
console.log(`July and earlier blogs: ${olderBlogs.length}`);
console.log(`Visible blogs (Aug+): ${blogs.length - olderBlogs.length}`);

// Print all blogs sorted by date
const sorted = [...blogs].sort((a, b) => new Date(a.date) - new Date(b.date));
sorted.forEach(b => {
    const visible = new Date(b.date) >= cutoff ? 'VISIBLE' : 'HIDDEN';
    console.log(`${b.date} | ${visible} | ${b.title}`);
});

// Save older blogs to JSON
fs.writeFileSync('older_blogs.json', JSON.stringify(olderBlogs, null, 2));
console.log('\nSaved older blogs to older_blogs.json');

// Save all blogs to JSON
fs.writeFileSync('all_blogs.json', JSON.stringify(blogs, null, 2));
console.log('Saved all blogs to all_blogs.json');