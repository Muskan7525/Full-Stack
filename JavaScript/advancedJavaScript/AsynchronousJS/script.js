//Asyncronous Java script

function abc(x) {
  console.log(x);
}

abc(1);
abc(2);
abc(3);
abc(4);
abc(5);
setTimeout(()=>{
    abc(12)
},1)
abc(6);
abc(7);
abc(8);
abc(9);
abc(10);

//CallBack Hell

function getData(D, nextData) {

  setTimeout(() => {
    console.log(D);
    if (nextData) {
      nextData();
    }
  }, 2000);
}

getData(1, () => {
  getData(2, () => {
    getData(3, () => {
      getData(4, () => {
        getData(5);
      });
    });
  });
});

