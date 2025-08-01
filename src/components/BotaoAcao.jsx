
// show!
const BotaoAcao = ({label, habilitado}) => {
    return (
        <button disable={!habilitado}>{label}

        </button>
    );
};

export default BotaoAcao