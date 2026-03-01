<button
  onClick={async () => {
    const token = localStorage.getItem("token");

    await fetch("/api/auth/delete-account", {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    alert("Conta deletada");
  }}
>
  Deletar conta
</button>