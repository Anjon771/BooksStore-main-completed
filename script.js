{
  // Change the editions, prices and sample pages here.
  const editions = [
    { name: "PDF", best: "Reading on a computer", price: 5.99 },
    { name: "E-book", best: "Phones and e-readers", price: 7.99 },
    { name: "Paperback", best: "Reading in a tent", price: 14.99 },
  ];
  const pages = [
    ["The wrong bus", "The driver said the last stop was the coast. It was not the coast. It was a gravel lot with one lamp, a locked kiosk and a dog who seemed to be in charge.", "I had a map, half a sandwich and a phone with nine percent left. The bus turned round, flashed its lights once and went back the way it came."],
    ["The dog knows", "The dog stood up, looked at me, and walked into the trees. After ten steps it stopped and looked back. I have followed worse advice.", "We walked until the road noise was gone. Then there was another noise, low and steady, and it was getting louder."],
    ["Not on the map", "I checked twice. The map showed forest, more forest, and a fold. It did not show a river, and it certainly did not show the river falling off the edge of the world.", "I sat down with my boots over the drop and laughed until the dog moved away from me."],
  ];
  const $ = (id) => document.getElementById(id), money = (n) => "$" + n.toFixed(2);
  let at = 0;
  function show() {
    const [t, ...ps] = pages[at];
    $("ch").textContent = t;
    $("page").replaceChildren(...ps.map((x) => Object.assign(document.createElement("p"), { textContent: x })));
    $("no").textContent = `${at + 1} of ${pages.length}`;
    $("prev").disabled = at === 0; $("next").disabled = at === pages.length - 1;
  }
  $("prev").onclick = () => { at--; show(); }; $("next").onclick = () => { at++; show(); }; show();

  $("rows").innerHTML = editions.map((e, i) => `<tr><th scope="row">${e.name}</th><td>${e.best}</td><td class="p">${money(e.price)}</td><td><a class="btn" href="#order" data-i="${i}" aria-label="Choose ${e.name}">Choose</a></td></tr>`).join("");
  $("ed").innerHTML = editions.map((e, i) => `<option value="${i}">${e.name}, ${money(e.price)}</option>`).join("");
  const count = () => Math.min(20, Math.max(1, Math.floor(+$("qty").value) || 1));
  const total = () => { $("total").textContent = money(editions[$("ed").value].price * count()); };
  $("rows").onclick = (e) => { const i = e.target.dataset.i; if (i) { $("ed").value = i; total(); } };
  $("ed").onchange = $("qty").oninput = total; $("qty").onchange = () => { $("qty").value = count(); total(); }; total();
  $("form").onsubmit = (e) => {
    e.preventDefault();
    const ok = /^\S+@\S+\.\S+$/.test($("mail").value);
    $("msg").textContent = ok ? `Thank you! ${count()} × ${editions[$("ed").value].name}. This is a demo, so no order was sent and nothing was charged.` : "Enter an email address, like name@example.com.";
    if (!ok) $("mail").focus();
  };
}
