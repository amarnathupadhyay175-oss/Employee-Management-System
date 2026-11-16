function SimpleValidation() {
  const amarLogin = (prev, formdata) => {
    let name = formdata.get("name");
    let password = formdata.get("password");

    let regex = /^[A-Z0-9]+$/i;

    if (name.length > 7) {
      return {
        error: "Only seven characters are allowed in this case"
      };
    } 
    else if (!regex.test(password)) {
      return {
        error: "Special symbols are not allowed"
      };
    } 
    else {
      return {
        message: "Login Successful"
      };
    }
  };

  const [data, action, pending] = useActionState(amarLogin, null);

  return (
    <div>
      <h1>Simple Validation</h1>

      {data?.message && <span>{data.message}</span>}

      {data?.error && <span>{data.error}</span>}

      <br /><br />

      <form action={action}>
        <input
          type="text"
          name="name"
          placeholder="Enter a Name"
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter a Password"
        />

        <br /><br />

        <button disabled={pending}>
          {pending ? "Loading..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default SimpleValidation;


