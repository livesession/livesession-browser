import ls, {
  CONTEXT_HEADER,
  ContextHeaderCallback,
  Options,
  PageViewIDCallback,
  SessionIDCallback,
} from "../index";

// all tests are running in production mode

const methods: string[] = [
  "getSessionURL",
  "getSessionID",
  "getPageViewID",
  "getContextHeader",
  "identify",
  "company",
  "invalidateSession",
  "newPageView",
  "setOptions",
  "setCustomParams",
  "off",
  "optOut",
  "debug",
];

beforeEach(() => {
  if (window.__ls) {
    delete window.__ls;
  }
});

// The snippet's __ls queues every call until the script loads: what the SDK
// hands over is what the script receives.
const queued = () => window.__ls.store.map((args: IArguments) => Array.from(args));

describe("calling functions", () => {
  test("Call any other function before init", () => {
    expect(() => {
      ls.setOptions({ rootHostname: "test" });
    }).toThrow();
  });
});

describe("Adding script", () => {
  const warning = "LiveSession already inited (skipping init() call)";

  const originalWarn = console.warn;
  afterEach(() => (console.warn = originalWarn));

  describe("Check adding script and console warn", () => {
    let consoleOutput: string[] = [];
    const mockedWarn = (output: string) => consoleOutput.push(output);
    beforeEach(() => (console.warn = mockedWarn));

    it("should call init method", () => {
      const initScript = jest.fn((trackID: string, options?: object) => ls.init(trackID));
      initScript("test");
      expect(initScript).toBeCalledTimes(1);
      expect(consoleOutput).toEqual([]);
    });
    it("Render script more than once", () => {
      ls.init("test1");
      ls.init("test2");
      expect(consoleOutput).toEqual([warning]);
    });
  });
});

describe("company", () => {
  // The SDK hands `company` (and identify's `company`) over as `__ls("company", id, params)`.
  it("passes the id and the params through as __ls('company', id, params)", () => {
    ls.init("TRACK_ID", null, { devMode: false, scriptURL: "" });
    ls.company("org_1", { name: "Acme", url: "https://acme.example", plan: "pro" });
    ls.company("org_2");
    expect(queued()).toEqual([
      ["init", "TRACK_ID", null],
      ["company", "org_1", { name: "Acme", url: "https://acme.example", plan: "pro" }],
      ["company", "org_2", undefined],
    ]);
  });

  it("identify takes the company as the same payload", () => {
    ls.init("TRACK_ID", null, { devMode: false, scriptURL: "" });
    const company = { company_id: "org_1", name: "Acme", logo_url: "https://acme.example/logo.png", params: { plan: "pro" } };
    ls.identify({ uid: "42", name: "Ann", company });
    expect(queued()).toEqual([
      ["init", "TRACK_ID", null],
      ["identify", { uid: "42", name: "Ann", company }],
    ]);
  });

  it("throws before init like every other method", () => {
    expect(() => ls.company("org_1")).toThrow();
  });
});

describe("serverLinking", () => {
  it("passes the option through init and setOptions as it is", () => {
    // The README's calls: no protocol (the account chooses it), and the
    // site's own keystrokes setting in every call.
    const keystrokes = false;
    const partner = /^https:\/\/partner\.example\/hooks\//;
    ls.init("TRACK_ID", { keystrokes, serverLinking: true }, { devMode: false, scriptURL: "" });
    ls.setOptions({ keystrokes, serverLinking: ["api.example.com", "*.example.net", partner] });
    ls.setOptions({ keystrokes, serverLinking: false });
    ls.setOptions({ keystrokes, serverLinking: null });
    const calls = queued();
    expect(calls).toEqual([
      ["init", "TRACK_ID", { keystrokes: false, serverLinking: true }],
      ["setOptions", { keystrokes: false, serverLinking: ["api.example.com", "*.example.net", partner] }],
      ["setOptions", { keystrokes: false, serverLinking: false }],
      ["setOptions", { keystrokes: false, serverLinking: null }],
    ]);
    expect(calls[1][1].serverLinking[2]).toBe(partner);
  });

  it("types the option and passes every other option through", () => {
    // Compile-time checks: ts-jest type-checks this file, so a type that
    // drifts fails the run (ts-jest caches per file: after changing only
    // the SDK's types, run `npx jest --no-cache`).
    interface PageOptions {
      keystrokes: boolean;
      rootHostname: string;
    }
    const pageOptions: PageOptions = { keystrokes: true, rootHostname: ".example.com" };
    const hosts = ["api.example.com", /^https:\/\/partner\.example\//] as const;
    const enabled = false as boolean;
    const maybeHosts = undefined as string[] | undefined;
    const accepted: Options[] = [
      { serverLinking: true },
      { serverLinking: false },
      { serverLinking: null },
      { serverLinking: enabled ? hosts : null },
      { serverLinking: [] },
      { serverLinking: ["api.example.com", "*.example.net", /^https:\/\/partner\.example\//] },
      { serverLinking: hosts },
      // undefined leaves the current value as it is (exactOptionalPropertyTypes
      // included; the consumer check runs with it)
      { serverLinking: undefined },
      { serverLinking: maybeHosts },
      { keystrokes: true, rootHostname: ".example.com", serverLinking: true },
      pageOptions,
    ];
    // @ts-expect-error: a single host still goes in a list
    const host: Options = { serverLinking: "api.example.com" };
    // @ts-expect-error: hosts are strings or RegExps
    const port: Options = { serverLinking: [443] };
    expect(accepted).toHaveLength(11);
    expect([host, port]).toHaveLength(2);
  });
});

describe("getSessionID, getPageViewID and getContextHeader", () => {
  it("hand the callback over as __ls(name, callback)", () => {
    ls.init("TRACK_ID", null, { devMode: false, scriptURL: "" });
    const onSessionID = jest.fn();
    const onPageViewID = jest.fn();
    const onContextHeader = jest.fn();
    ls.getSessionID(onSessionID);
    ls.getPageViewID(onPageViewID);
    ls.getContextHeader(onContextHeader);
    const calls = queued();
    expect(calls).toEqual([
      ["init", "TRACK_ID", null],
      ["getSessionID", onSessionID],
      ["getPageViewID", onPageViewID],
      ["getContextHeader", onContextHeader],
    ]);
    expect(calls[3][1]).toBe(onContextHeader);
  });

  it("the script answers through the same callbacks", () => {
    ls.init("TRACK_ID", null, { devMode: false, scriptURL: "" });
    const answers: Record<string, unknown[]> = {
      getSessionID: ["0b9a6c2e-5d1f-4e7a-9c3b-8f2d1a6e4b70"],
      getPageViewID: [null],
      getContextHeader: ["ses_0b9a6c2e;vis_7e4d2a1c;pv_3f8b6d0a", "X-LiveSession-Context"],
    };
    // the loaded script replaces the snippet's queue with its own __ls
    window.__ls = (name: string, callback: (...args: unknown[]) => void) => callback(...answers[name]);
    const received: unknown[][] = [];
    ls.getSessionID((sessionID) => received.push([sessionID]));
    ls.getPageViewID((pageViewID) => received.push([pageViewID]));
    ls.getContextHeader((value, name) => received.push([value, name]));
    expect(received).toEqual([
      ["0b9a6c2e-5d1f-4e7a-9c3b-8f2d1a6e4b70"],
      [null],
      ["ses_0b9a6c2e;vis_7e4d2a1c;pv_3f8b6d0a", "X-LiveSession-Context"],
    ]);
  });

  it("type the callbacks as the script calls them", () => {
    // Compile-time checks, like the option's above.
    const onContextHeader: ContextHeaderCallback = (value, name) => {
      const headerName: "X-LiveSession-Context" = name;
      return [value, headerName];
    };
    // @ts-expect-error: the value is null where nothing is linked
    const valueOnly: ContextHeaderCallback = (value: string) => value;
    // @ts-expect-error: the id is null once the visitor opted out
    const sessionIDOnly: SessionIDCallback = (sessionID: string) => sessionID;
    // @ts-expect-error: a page view id may be a number
    const pageViewIDString: PageViewIDCallback = (pageViewID: string | null) => pageViewID;
    expect([onContextHeader, valueOnly, sessionIDOnly, pageViewIDString]).toHaveLength(4);
  });

  it("export the header's name", () => {
    expect(CONTEXT_HEADER).toBe("X-LiveSession-Context");
  });

  it("throw before init like every other method", () => {
    expect(() => ls.getSessionID(() => {})).toThrow();
    expect(() => ls.getPageViewID(() => {})).toThrow();
    expect(() => ls.getContextHeader(() => {})).toThrow();
  });
});

describe("devMode", () => {
  it("should log called method in console", () => {
    ls.init("TRACK_ID", null, { devMode: true, scriptURL: "" });
    // @ts-ignore: Unreachable code error
    const returnValues = methods.map((method) => ls[method]());
    expect(returnValues.map((val) => val)).toEqual(
      methods.map((method) => `Skipping method: ${method}, devMode enabled`)
    );
  });
});
