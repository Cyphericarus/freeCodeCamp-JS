const books = [
    {
        title: 'Atomic Habits',
        authorName: 'James Clear',
        releaseYear: 2019
    },
    {
        title: 'The Embedded Entrepreneur',
        authorName: 'Arvid Kahl',
        releaseYear: 2013
    },
    {
        title: 'Rich Dad Poor Dad',
        authorName: 'Robert Kiyosaki',
        releaseYear: 1943
    },
    {
        title: 'Zero to Sold',
        authorName: 'Arvid Kahl',
        releaseYear: 2020
    }
];

const sortByYear = (bookA, bookB) => {
    if (bookA.releaseYear < bookB.releaseYear)
        return -1;
    else if (bookA.releaseYear > bookB.releaseYear)
        return 1;
    else
        return 0
}

let filteredBooks = books.filter(book => book.releaseYear <= 1950);

filteredBooks.sort(sortByYear);

