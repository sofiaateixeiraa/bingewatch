interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

// mensagem legível quando um pedido à api falha
export default function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="mx-auto my-12 flex max-w-md flex-col gap-3 rounded-3xl border border-[#5C2A24] bg-[#111113] p-7"
    >
      <p className="text-[13px] font-medium tracking-[0.14em] text-[#FF7A6B] uppercase">Erro</p>
      <p className="text-[40px] leading-none font-medium tracking-[-0.045em]">Algo correu mal.</p>
      <p className="text-[#D6D2C9]">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 h-12 cursor-pointer self-start rounded-full bg-[#F4F1EA] px-6 font-semibold text-[#070708] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4C7DFF]"
        >
          Tentar novamente
        </button>
      )}
    </div>
  );
}
