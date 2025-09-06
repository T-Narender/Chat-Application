// const AuthImagePattern = ({ title, subtitle }) => {
//   return (
//     <div className="hidden lg:flex items-center justify-center bg-base-200 p-12">
//       <div className="max-w-md text-center">
//         <div className="grid grid-cols-3 gap-3 mb-8">
//           {[...Array(9)].map((_, i) => (
//             <div
//               key={i}
//               className={`aspect-square rounded-2xl bg-primary/10 ${
//                 i % 2 === 0 ? "animate-pulse" : ""
//               }`}
//             />
//           ))}
//         </div>
//         <h2 className="text-2xl font-bold mb-4">{title}</h2>
//         <p className="text-base-content/60">{subtitle}</p>
//       </div>
//     </div>
//   );
// };

// export default AuthImagePattern;

const AuthImagePattern = ({ title, subtitle }) => {
  return (
    <div className="hidden lg:flex flex-col items-center justify-center bg-base-200 p-12">
      {/* Animated WhatsApp/Windows-like bubbles */}
      <div className="flex gap-4 mb-8">
        <div className="animate-bounce">
          <div className="w-16 h-16 rounded-full bg-green-400/80 shadow-lg flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="16" fill="#25D366"/>
              <path d="M22.5 17.5c-.3-.2-1.8-.9-2.1-1-...Z" fill="#fff"/>
            </svg>
          </div>
        </div>
        <div className="animate-pulse">
          <div className="w-12 h-12 rounded-xl bg-blue-400/80 shadow-lg"></div>
        </div>
        <div className="animate-bounce delay-200">
          <div className="w-10 h-10 rounded-full bg-green-300/80 shadow-lg"></div>
        </div>
      </div>
      {/* Pattern grid */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[...Array(9)].map((_, i) => (
          <div
            key={i}
            className={`aspect-square rounded-2xl bg-primary/10 ${
              i % 2 === 0 ? "animate-pulse" : ""
            }`}
          />
        ))}
      </div>
      <h2 className="text-2xl font-bold mb-4">{title}</h2>
      <p className="text-base-content/60">{subtitle}</p>
    </div>
  );
};

export default AuthImagePattern;