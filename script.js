const title = document.getElementById("title");

const poem = document.getElementById("poem");

const pages = [

  {

    title: "",

    poem: ""

  },

  {

    title: "白昼",

    poem: ""

  },

  {

    title: "白昼",

    poem: "おやすみなさい"

  },

  {

    title: "白昼",

    poem: "おやすみなさい\n。獏の夢"

  }

];

let page = 0;

function showPage() {

  title.textContent = pages[page].title;

  poem.textContent = pages[page].poem;

}

showPage();

document.body.addEventListener("click", () => {

  page++;

  if (page >= pages.length) {

    page = 0;

  }

  showPage();

});
