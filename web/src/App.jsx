// import "./App.css";
import { Show, SignInButton, UserButton } from "@clerk/react";

export default function App() {
  return (
    <>
      <h1>Hello World</h1>

      <Show when="signed-out">
        <SignInButton mode="modal" />
        {/* <SignUpButton /> */}
      </Show>
      <Show when="signed-in">
        <UserButton />
      </Show>
    </>
  );
}
