var motoGP = [
  {
    circuit: 'Losail',
    location: 'Qatar',
    winner: { firstName: 'Andrea', lastName: 'Dovizioso', country: 'Italy' }
  },
  {
    circuit: 'Autodromo',
    location: 'Argentine',
    winner: { firstName: 'Cal', lastName: 'Crutchlow', country: 'UK' }
  },
  {
    circuit: 'De Jerez',
    location: 'Spain',
    winner: { firstName: 'Valentino', lastName: 'Rossi', country: 'Italy' }
  },
  {
    circuit: 'Mugello',
    location: 'Italy',
    winner: { firstName: 'Andrea', lastName: 'Dovizioso', country: 'Italy' }
  }
];

// Kelompokkan berdasarkan negara pemenang
let result = {};

for (let i = 0; i < motoGP.length; i++) {
  let country = motoGP[i].winner.country;
  let name = motoGP[i].winner.firstName + " " + motoGP[i].winner.lastName;
  let winLocation = motoGP[i].circuit + ", " + motoGP[i].location;

  if (!result[country]) {
    result[country] = {
      winningCircuits: [],
      totalWin: 0
    };
  }

  result[country].winningCircuits.push({
    name: name,
    winLocation: winLocation
  });
  result[country].totalWin++;
}

console.log(result);