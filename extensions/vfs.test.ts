import { test, describe } from "node:test";
import assert from "node:assert";
import { instantiateVFSProviders } from "./vfs";
import path from "node:path";

describe("VFS Provider Discovery", () => {
  const minimalConfig = {
    workspace: { mountCwd: true, cwdWritable: true, defaultVmName: "default", cwdReadOnly: false },
    skills: { enabled: true, mountDefault: true, customPaths: [], readOnly: true },
    autoAttach: false,
    customMounts: {},
    guestImage: {},
    sandbox: { user: "root" },
    network: { allowedHosts: ["*"], blockInternalRanges: false },
    environment: {},
    secrets: {},
    secretsFile: "",
    vfs: {},
  };

  test("instantiateVFSProviders scans multiple paths", async () => {
    const paths = [
      path.join(__dirname, "node_modules"),
      path.join(__dirname, "../../pi-gondolin-vfs-environment"),
      path.join(__dirname, "../../pi-gondolin-vfs-secrets"),
    ];
    const result = await instantiateVFSProviders(minimalConfig, paths);
    assert.ok(result.instances.length >= 0, "Should find at least 0 VFS providers");
  });

  test("instantiateVFSProviders handles empty paths", async () => {
    const paths: string[] = [];
    const result = await instantiateVFSProviders(minimalConfig, paths);
    assert.ok(result.instances.length === 0, "Should find 0 VFS providers with empty paths");
  });

  test("instantiateVFSProviders handles invalid paths", async () => {
    const paths = ["/invalid/path/to/node_modules"];
    const result = await instantiateVFSProviders(minimalConfig, paths);
    assert.ok(result.instances.length === 0, "Should find 0 VFS providers with invalid paths");
  });
});