let m = [[1, 2], [2, 3], [3, 4]]
sumaTotal = 0;
for (let i = 0; i < m.length; i++) {
    for (let j = 0; j < m[i].length; j++) {
        sumaTotal += m[i][j];
    }
}

console.log(sumaTotal);