const TypingIndicator = () => {
   return (
      <div className="flex flex-row gap-2 bg-gray-200 rounded-xl self-start px-3 py-1">
         <Dot />
         <Dot className="[animation-delay:0.2s]" />
         <Dot className="[animation-delay:0.4s]" />
      </div>
   );
};

type DotProps = {
   className?: string;
};
const Dot = ({ className }: DotProps) => (
   <div
      className={`w-2 h-2 rounded-full bg-gray-800 animate-pulse ${className}`}
   ></div>
);
export default TypingIndicator;
