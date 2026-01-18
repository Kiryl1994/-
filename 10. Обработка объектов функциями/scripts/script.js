const clients = [
  {
    firstName: "Александр",
    lastName: "Иванчук",
    date: "11-29-1990",
    phone: "8 (929) 988-90-09",
    amounts: [2546, 2098, 764, 7266],
  },
  {
    firstName: "Анатолий",
    lastName: "Стаценко",
    date: "02-12-1987",
    phone: null,
    amounts: [563, 8287, 889],
  },
  {
    firstName: "Марина",
    lastName: "Петрова",
    date: "07-26-1997",
    phone: "8 (899) 546-09-08",
    amounts: [6525, 837, 1283, 392],
  },
  {
    firstName: "Иван",
    lastName: "Караванов",
    date: "09-12-1999",
    phone: null,
    amounts: [7634, 283, 9823, 3902],
  },
  {
    firstName: "Оксана",
    lastName: "Абрамова",
    date: "01-24-2002",
    phone: "8 (952) 746-99-22",
    amounts: [342, 766, 362],
  },
];

//1
const newClient = {};

//2

newClient.firstName = prompt("Введите имя клиента:");
newClient.lastName = prompt("Введите фамилию клиента:");
newClient.date = prompt("Введите дату рождения клиента (мм-дд-гггг:)");
newClient.phone = prompt("Введите телефон клиента:");

//3

newClient.amounts = [];

//4

while (confirm(`Добавить покупку для клиента ${newClient.firstName}?`)) {
  const amount = Number(prompt("Введите сумму покупки:"));
  if (!isNaN(amount)) {
    newClient.amounts.push(amount);
  }
}

// 5
clients.push(newClient);




//1

function fullName(client) {
  return `${client.firstName} ${client.lastName}`;
}

//2

function getBirthday(dateStr) {
  const [month, day, year] = dateStr.split("-");
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  let result = birthDate.toLocaleString("ru-RU", {
    day: "numeric",
    month: "long"
  });

  if (
    birthDate.getDate() === today.getDate() &&
    birthDate.getMonth() === today.getMonth()
  ) {
    result += " (сегодня)";
  }

  return result;
}

console.log(getBirthday(clients[0].date));

//3

function getAllAmount(amounts) {
  let sum = 0;

  for (let i = 0; i < amounts.length; i++) {
    sum += amounts[i];
  }

  return sum;
}

console.log(getAllAmount(clients[0].amounts));

//4

function getAverageAmount(amounts) {
  let sum = 0;

  for (let i = 0; i < amounts.length; i++) {
    sum += amounts[i];
  }

  const average = sum / amounts.length;
  return average.toFixed(1);
}

console.log(getAverageAmount(clients[0].amounts));

//5
function getAverageAmount(amounts) {
  const average = getAllAmount(amounts);
  return (average / amounts.length).toFixed(1);
}

console.log(getAverageAmount(clients[0].amounts));

//6

const showClients = (clientsArray) => {
  for (let i = 0; i < clientsArray.length; i++) {
    const client = clientsArray[i];

    const name = fullName(client);
    const average = getAverageAmount(client.amounts);
    const birthday = getBirthday(client.date);

    console.log(
      `Клиент ${name} имеет среднюю сумму чека ${average}. День рождения клиента: ${birthday}`
    );
  }
};

//7

showClients(clients);

//8

try {
  showClients();
} catch (error) {
  console.log("Вызвана функция без параметров");
  console.log(error.message);
}

//9

const bestClients = [
  {
    firstName: "Дмитрий",
    lastName: "Смирнов",
    date: "05-14-1985",
    phone: "8 (900) 111-22-33",
    amounts: [12000, 8500, 4300]
  },
  {
    firstName: "Елена",
    lastName: "Ковалева",
    date: "10-03-1992",
    phone: "8 (900) 431-22-53",
    amounts: [7600, 2100]
  },
   {
    firstName: "Сергей",
    lastName: "Волков",
    date: "12-21-1988",
    phone: "8 (915) 222-33-44",
    amounts: [5400, 3200, 4100]
  }
];

//10

setTimeout(() => {
  showClients(bestClients);
}, 3000);

//11

function whoSpentMore(clientsArray) {
  let maxSum = 0;       
  let topClient = null; 

  for (let i = 0; i < clientsArray.length; i++) {
    const client = clientsArray[i];
    const total = getAllAmount(client.amounts);

    if (total > maxSum) {
      maxSum = total;
      topClient = client;
    }
  }

  if (topClient) {
    console.log(`Больше всех потратил ${fullName(topClient)}. Сумма покупок: ${maxSum}.`);
  }
}

//12

whoSpentMore(clients);
whoSpentMore(bestClients);