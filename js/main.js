(function getApi() {
  var xhttp = new XMLHttpRequest();

  xhttp.onreadystatechange = function () {
    if (this.readyState == 4 && this.status == 200) {
      var result = this.responseText;
      var adel = JSON.parse(result);
      var dola = "";

      for (i = 0; i < adel.length; i++) {
        var cartona = ` <div class="md:col-4 text-center mb-5">
            <img class="w-75" src="${adel[i].url}">
            <h4>${adel[i].title}</h4>
            <h6>${adel[i].id}</h6>
          </div>
          `;
        dola = dola + cartona;
      }
      document.querySelector(".test").innerHTML = dola;
    }
  };
  xhttp.open("GET", "https://jsonplaceholder.typicode.com/photos", true);
  xhttp.send();
})();
