
export const getRandomItem = (array) => {
    if (!array || array.length === 0) return null;
    const randomIndex = Math.floor(Math.random() * array.length);
    return array[randomIndex];
};

export const shuffleArray = (array) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

// Helper to avoid immediate repetition if we were tracking history
export const getUniqueRandomItem = (array, lastItem) => {
    if (array.length <= 1) return array[0];
    let item;
    do {
        item = getRandomItem(array);
    } while (item === lastItem);
    return item;
};
