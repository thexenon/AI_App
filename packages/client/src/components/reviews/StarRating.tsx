import { FaRegStar, FaStar } from 'react-icons/fa';

type Props = {
   value: number;
};

const StarRating = ({ value }: Props) => {
   const placeholders = [1, 2, 3, 4, 5];

   return (
      <div className="flex gap-1 ">
         {placeholders.map((p) =>
            p <= value ? (
               <FaStar key={p} className="text-yellow-300" />
            ) : (
               <FaRegStar key={p} />
            )
         )}
      </div>
   );
};

export default StarRating;
