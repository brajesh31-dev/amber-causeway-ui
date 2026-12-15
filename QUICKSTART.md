# Quickstart

Use a single control when you want one piece of state. This example loads Light Budget directly from its folder and listens at a plain HTML host. The three native number outputs remain usable without watching the decorative measurement bar.

## Serve the checkout

From the root of a checkout, run:

~~~sh
python3 -m http.server 8080 --bind 127.0.0.1
~~~

Open [the direct Light Budget route](http://127.0.0.1:8080/light-budget/). For a trial app, put the following HTML in a separate local page next to the three component folders:

~~~html
<script type="module" src="./light-budget/light-budget.js"></script>
<amber-light-budget></amber-light-budget>
<p id="remaining">Edit a field to see the accepted result.</p>
<script type="module">
  const instrument = document.querySelector("amber-light-budget");
  const status = document.querySelector("#remaining");
  instrument.addEventListener("amber-change", ({ detail }) => {
    status.textContent = detail.text;
  });
</script>
~~~

Enter a supply of **100 W**, **5** fixtures, **10 W** per fixture, and **50 W** reserve. The accepted result reports 50 W load, 50 W remaining, and 0 W spare beyond the reserve. Change the reserve to 51 W and confirm the shortfall is 1 W. An empty number field reports invalid input without committing a replacement or reporting success to the host.

## Adapt the example

- For a registry-based consumer, replace the relative script with the entry path from [installation](INSTALL.md).
- In a framework, wait for the custom element to be defined before assigning its documented property. For Light Budget assign a four-integer array in the documented order. Attach your own host listener before simulating user changes.
- A programmatic assignment is silent. If you mirror values into a form or application store, initialize and reset the mirror yourself.
- Use a normal application validation step before persistence. These widgets are not form-associated controls or hardware APIs.

See the [working form example](examples/vanilla-js/index.html), [interaction contracts](docs/INTERACTION.md), and [compatibility notes](COMPATIBILITY.md).
