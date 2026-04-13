import BotaoVerde from './components/BotaoVerde';
import CabecalhoLoja from './components/CabecalhoLoja';
import BotaoUniversal from './components/BotaoUniversal';
import CrachaVisitante from './components/CrachaVisitante';
import AvisoSistema from './components/AvisoSistema';
import ContadorLikes from './components/ContadorLikes';
import Disjuntor from './components/Disjuntor';
import CampoDigitacao from './components/CampoDigitacao';
import AcessoBancario from './components/AcessoBancario';
import SenhaSecreta from './components/SenhaSecreta';

export default function App() {
    return (
        <div>
            <BotaoVerde />
            <CabecalhoLoja />
            <BotaoUniversal textoBotao="Gabi" />
            <BotaoUniversal textoBotao="Julia" />
            <BotaoUniversal textoBotao="Login" />
            <CrachaVisitante nome="Gabriela Yamamoto" acesso="Administrador" />
            <AvisoSistema mensagem="Sucesso!" corAlerta="green" />
            <ContadorLikes />
            <Disjuntor />
            <CampoDigitacao />
            <AcessoBancario />
            <SenhaSecreta />
        </div>
    );
}
