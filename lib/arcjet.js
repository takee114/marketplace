// Arcjet disabled - stub implementation
// This file provides a minimal compatible interface used by the app.
// It intentionally does not call the Arcjet service.

function makeDecision() {
  return {
    isDenied() {
      return false;
    },
    // placeholder for reason if needed by callers
    reason: {},
  };
}

const aj = {
  // protect(req, opts) -> returns a decision-like object
  async protect(_req, _opts) {
    return makeDecision();
  },
  // other helper methods can be added as needed
};

export default aj;
