export default function sortByDateTaken(collection) {
    return collection.sort((a, b) =>
        Number(a.data.dateTaken) > Number(b.data.dateTaken) ? 1 : -1
    );
}