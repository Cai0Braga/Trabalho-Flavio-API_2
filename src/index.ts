import { app } from "./app";
import rotaUsuario from "./rota/rotaUsuario";
import rotaPost from "./rota/rotaPost";

app.use("/usuarios", rotaUsuario);
app.use("/posts", rotaPost);
