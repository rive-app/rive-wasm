import * as rive from "../src/rive";

import { loadFile, loadRive, waitForPredicate } from "./helpers";

const originalErrorLog = console.error;
const errorLogMock = jest.fn();

beforeEach(() => {
  errorLogMock.mockClear();
  console.error = errorLogMock;
});

afterEach(() => {
  console.error = originalErrorLog;
});

test("gets the view model name from an instance", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: true,
  });
  const viewModelInstance = r.viewModelInstance;
  expect(viewModelInstance).not.toBe(null);
  expect(viewModelInstance?.viewModelName).toBe("vm1");
  r.cleanup();
});

test("Autobinds correctly to the right view model instance", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: true,
  });
  const viewModelInstance = r.viewModelInstance;
  expect(viewModelInstance).not.toBe(null);
  expect(viewModelInstance?.properties.length).toBe(2);
  expect(viewModelInstance?.properties[0].name).toBe("vm2");
  expect(viewModelInstance?.properties[0].type).toBe("viewModel");
  expect(viewModelInstance?.properties[1].name).toBe("outer");
  expect(viewModelInstance?.properties[1].type).toBe("string");
  r.cleanup();
});

test("Binds the default view model instance correctly", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: false,
  });
  const viewModel = r.viewModelByName("vm1");
  expect(viewModel).not.toBe(null);
  const viewModelInstance = viewModel!.defaultInstance();
  expect(viewModelInstance).not.toBe(null);
  r.bindViewModelInstance(viewModelInstance!);
  expect(r.viewModelInstance).not.toBe(null);
  const outerStringProp = viewModelInstance?.string("outer");
  expect(outerStringProp?.value).toBe("outer-start");
  const innerStringProp = viewModelInstance?.string("vm2/vm3/inner");
  expect(innerStringProp?.value).toBe("inner-start");
  r.cleanup();
});

test("Binds an empty view model instance correctly", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: false,
  });
  const viewModel = r.viewModelByName("vm1");
  expect(viewModel).not.toBe(null);
  const viewModelInstance = viewModel!.instance();
  expect(viewModelInstance).not.toBe(null);
  r.bindViewModelInstance(viewModelInstance!);
  expect(r.viewModelInstance).not.toBe(null);
  const outerStringProp = viewModelInstance?.string("outer");
  expect(outerStringProp?.value).toBe("");
  const innerStringProp = viewModelInstance?.string("vm2/vm3/inner");
  expect(innerStringProp?.value).toBe("");
  r.cleanup();
});

test("Handles property callbacks correctly", async () => {
  const mockCallback = jest.fn();
  const canvas = document.createElement("canvas");
  let advanceCount = 0;
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: true,
    onAdvance: () => {
      advanceCount++;
    },
  });
  expect(r.viewModelInstance).not.toBe(null);
  await waitForPredicate(() => advanceCount >= 1);
  const outerStringProp = r.viewModelInstance?.string("outer");
  expect(outerStringProp).not.toBe(null);
  expect(outerStringProp?.value).toBe("outer-start");
  outerStringProp?.on(mockCallback);
  outerStringProp!.value = "outer-update";
  const advancesAtUpdate = advanceCount;
  await waitForPredicate(() => advanceCount > advancesAtUpdate);
  expect(r.viewModelInstance?.string("outer")?.value).toBe("outer-update");
  expect(mockCallback).toBeCalledTimes(1);
  r.cleanup();
});

test("Replaces view model instance with a new value from another tree", async () => {
  const canvas = document.createElement("canvas");
  const [file1, file2] = await Promise.all(
    [0, 1].map(() =>
      loadRive({
        canvas: canvas,
        buffer: loadFile("assets/data_bind_runtime_test.riv"),
        autoplay: true,
        autoBind: true,
      }),
    ),
  );
  const file1Vmi = file1.viewModelInstance;
  expect(file1Vmi).not.toBe(null);
  const file2Vmi = file2.viewModelInstance;
  expect(file2Vmi).not.toBe(null);
  const file1Vm3 = file1Vmi?.viewModel("vm2/vm3");
  expect(file1Vm3).not.toBe(null);
  const replaced = file2Vmi?.replaceViewModel("vm2/vm3", file1Vm3!);
  expect(replaced).toBe(true);
  const str = file1Vm3?.string("inner");
  expect(str).not.toBe(null);
  expect(str.value).toBe("inner-start");
  str.value = "inner-update";
  // Retrieve the same string property from the other tree and ensure it's been updated as well
  const strFromFile2 = file2Vmi?.string("vm2/vm3/inner");
  expect(strFromFile2.value).toBe("inner-update");
  file1.cleanup();
  file2.cleanup();
});

test("Replaces a view model instance with one of another view model", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: false,
  });
  const viewModel = r.viewModelByName("vm1");
  expect(viewModel).not.toBe(null);
  const viewModelInstance = viewModel!.defaultInstance();
  expect(viewModelInstance).not.toBe(null);
  const viewModel2 = r.viewModelByName("vm2");
  const viewModelInstance2 = viewModel2!.defaultInstance();
  // A property that does not hold a view model still refuses the instance.
  const replacedString = viewModelInstance?.replaceViewModel(
    "vm2/vm3/inner",
    viewModelInstance2!,
  );
  expect(replacedString).toBe(false);
  const replaced = viewModelInstance?.replaceViewModel(
    "vm2/vm3",
    viewModelInstance2!,
  );
  expect(replaced).toBe(true);
  r.cleanup();
});

test("Loads an invalid view model.", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: false,
  });
  const viewModel = r.viewModelByName("vm1x");
  expect(viewModel).toBe(null);
  expect(errorLogMock.mock.calls.length).toBe(1);
  expect(errorLogMock.mock.lastCall[0]).toBe(
    "Could not find View Model named vm1x.",
  );
  r.cleanup();
});

test("Cannot auto bind artboard.", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: true,
    artboard: "disconnected",
  });
  const vmi = r.viewModelInstance;
  expect(vmi).toBe(null);
  expect(errorLogMock.mock.calls.length).toBe(1);
  expect(errorLogMock.mock.lastCall[0]).toBe(
    "Could not find a View Model linked to Artboard disconnected.",
  );
  r.cleanup();
});

test("Loads an invalid view model instance by name.", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: false,
  });
  const viewModel = r.viewModelByName("vm1");
  expect(viewModel).not.toBe(null);
  const viewModelInstance = viewModel?.instanceByName("wrong-name");
  expect(viewModelInstance).toBe(null);
  expect(errorLogMock.mock.calls.length).toBe(1);
  expect(errorLogMock.mock.lastCall[0]).toBe(
    "Could not find View Model Instance named wrong-name. Was it marked to export with the file?",
  );
  r.cleanup();
});

test("Loads an invalid view model instance by index.", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/data_bind_runtime_test.riv"),
    autoplay: true,
    autoBind: false,
  });
  const viewModel = r.viewModelByName("vm1");
  expect(viewModel).not.toBe(null);
  const viewModelInstance = viewModel?.instanceByIndex(10);
  expect(viewModelInstance).toBe(null);
  expect(errorLogMock.mock.calls.length).toBe(1);
  expect(errorLogMock.mock.lastCall[0]).toBe(
    "Could not find View Model Instance. Index 10 is out of range.",
  );
  r.cleanup();
});


test("Adds an instance to a list in the right position", async () => {
  const canvas = document.createElement("canvas");
  const r = await loadRive({
    canvas: canvas,
    buffer: loadFile("assets/list_add_instance_at_test.riv"),
    autoplay: true,
    autoBind: true,
  });
  const rootViewModel = r.viewModelInstance;
  const childViewModel = r.viewModelByName("child");
  expect(childViewModel).not.toBe(null);
  const list = rootViewModel!.list("lis");
  expect(list).not.toBe(null);
  let count = 0;
  while (count++ < 3) {
    const viewModelInstance = childViewModel?.instance();
    expect(viewModelInstance).not.toBe(null);
    viewModelInstance!.string("str")!.value = "fixed";
    list?.addInstance(viewModelInstance!);
  }
  expect(list?.length).toBe(3);
  const positionedInstance = childViewModel?.instance();
  positionedInstance!.string("str")!.value = "moved";
  list?.addInstanceAt(positionedInstance!, 1);
  expect(list?.length).toBe(4);

  const readInstance = list!.instanceAt(1);
  expect(readInstance?.string("str").value).toBe("moved");

  const invalidPositionedInstance = childViewModel?.instance();
  const result = list?.addInstanceAt(invalidPositionedInstance!, 10);
  expect(result).toBe(false);
  expect(list?.length).toBe(4);
  r.cleanup();
});

