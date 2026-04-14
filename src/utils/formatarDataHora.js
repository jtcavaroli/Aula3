export const formatarDataHora = (dataString) => {
  if (!dataString) return { data: "", hora: "" };

  const data = new Date(dataString);

  return {
    data: data.toLocaleDateString("pt-BR"),
    hora: data.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
};

export const formatarData = (dataString) => {
  if (!dataString) return { data: "" };

  const data = new Date(dataString);

  return {
    data: data.toLocaleDateString("pt-BR"),
  };
};