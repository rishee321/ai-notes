import { Show, SignIn } from "@clerk/react";

function ProtectedRoute({ children }) {
  return (
    <>
      <Show when="signed-in">
        {children}
      </Show>

      <Show when="signed-out">
        <div className="auth-page">
          <h2>Please Login First</h2>
          <SignIn />
        </div>
      </Show>
    </>
  );
}

export default ProtectedRoute;
