const Switch = (props) => {
  return (
    <main>
      <button
        className={props.switchValue === true ? "yes" : "no"}
        // If the value of the state switch is true then apply class "yes", otherwise aplply class "no".
        // Function setSwitch initialise the value of the state to "true" when the <button>ON</button> is clicled
        onClick={() => {
          props.setSwitch(true);
        }}
      >
        ON
      </button>
      <button
        className={props.switchValue === true ? "no" : "yes"}
        // If the value of the state switch is true then apply class "yes", otherwise aplply class "no".
        // Function setSwitch initialise the value of the state to "false" when the <button>OFF</button> is clicked
        onClick={() => {
          props.setSwitch(false);
        }}
      >
        OFF
      </button>
    </main>
  );
};

export default Switch;
