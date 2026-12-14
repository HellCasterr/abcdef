# Building the portal without DFX

Run npm ci and npm run build from the repository root. DFX generates fresh declarations when installed. Frontend-only hosts without DFX use this snapshot of the two Motoko interfaces. No canister is created or updated by the fallback.

The snapshot was generated with the Motoko compiler and icp-bindgen 0.4.1, using the application's @dfinity imports. If the backend changes, use dfx generate with the updated canisters and copy the generated .did.js and .did.d.ts files for both canisters from src/declarations into this folder. Check the public methods, update the normalized source hashes in prepare-bindings.mjs, and run a clean build without DFX.

Run node --test tests/portal.test.mjs from the frontend workspace under Node 22.18 or later to test the login result handling and asset filter.
