import { Bench } from "tinybench";
import {
  defineMediatorRequestKey,
  Mediator,
} from "../dist/index.js";

const k = defineMediatorRequestKey("bench");
const Req = class {
  static mediatorKey = k;
  constructor(v) {
    this.v = v;
  }
};
const m = new Mediator();
m.register(Req, {
  handle(r) {
    return r.v;
  },
});

const bench = new Bench({ time: 400 });
bench.add("Mediator.send registered handler", async () => {
  await m.send(new Req(1));
});

await bench.run();
console.table(bench.table());
