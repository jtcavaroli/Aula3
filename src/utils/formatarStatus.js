export const formatarStatus = (statusString) => {
    
    if (!statusString) return { status: "" };

    switch (statusString) {
        case "agendada":
            return "Agendada";
        case "agendado":
            return "Agendado";
        case "realizada":
            return "Realizada";
        case "cancelada":
            return "Cancelada";
        case "aguardando_resultado":
            return "Aguardando resultado";
        case "resultado_disponivel":
            return "Resultado disponível";
        default:
            return statusString;
    }
};
