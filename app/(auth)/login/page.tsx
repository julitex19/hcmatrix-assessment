import Image from "next/image";

export default function LoginPage() {
  return (
    <main className="h-screen w-screen flex flex-col lg:flex-row">

      {/* LEFT SIDE */}
      <section className="w-full lg:w-1/2 bg-white flex items-center justify-center py-12 lg:py-0">
        <div className="w-full max-w-md px-6">

          {/* Logo + Heading */}
          <div className="flex flex-col items-center justify-center text-center gap-2 mb-6">
            <Image
              src="/images/logo.svg"
              alt="HCMatrix"
              width={120}
              height={120}
            />
            <h1 className="text-lg font-normal text-gray-700">
              Sign in to manage your organization
            </h1>
          </div>

          {/* Email */}
          <div className="mt-6">
            <label className="text-sm text-gray-600">Email Address</label>
            <div className="relative mt-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                ✉️
              </span>
              <input
                type="email"
                placeholder="you@company.com"
                className="w-full pl-10 pr-4 py-3 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Password */}
          <div className="mt-4">
            <div className="flex justify-between items-center">
              <label className="text-sm text-gray-600">Password</label>
              <a
                href="#"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot Password?
              </a>
            </div>
            <div className="relative mt-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                🔒
              </span>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Sign In */}
          <button
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition"
          >
            Sign In
          </button>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-gray-200" />
            <span className="text-sm text-gray-400">Or continue with</span>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* Google Login */}
          <button className="w-full border py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition">
            <Image
              src="/images/Icon.svg"
              alt="HCMatrix"
              width={20}
              height={20}
            />
            <span className="text-sm font-medium">Login with Google</span>
          </button>

          {/* Footer */}
          <p className="text-sm text-gray-500 mt-6 text-center">
            Don’t have an account?{" "}
            <span className="text-blue-600">
              Contact your administrator
            </span>
          </p>
        </div>
      </section>

      {/* RIGHT SIDE */}
      <section className="w-full lg:w-1/2 relative hidden lg:block">
        <div className="absolute inset-0 bg-linear-to-br from-blue-600 via-indigo-600 to-purple-700" />

        <Image
          src="/images/login-bg.svg"
          alt=""
          fill
        />

        <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 sm:px-12 lg:px-16 text-white">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[36px] font-bold leading-tight mb-4">
            Welcome to the future of HR management
          </h2>

          <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-normal mb-10 max-w-full sm:max-w-lg lg:max-w-xl">
            Streamline your workforce operations with powerful tools designed for modern HR professionals.
          </p>

          {/* HR Tip Card */}
          <div className="w-full max-w-full sm:max-w-md bg-white/15 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg">
            <h4 className="font-semibold mb-2 flex items-center justify-center gap-2">
              💡 HR Tip of the Day
            </h4>
            <p className="text-sm text-blue-100 leading-relaxed">
              Tip: Schedule regular one-on-ones to boost employee engagement by 40%.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}



// "use client";

// import { useRouter } from "next/navigation";

// export default function LoginPage() {

//   const router = useRouter();

//   function handleLogin() {

//     // after login → go to dashboard
//     router.push("/");
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-100">

//       <div className="bg-white p-8 rounded-xl shadow w-96">

//         <h1 className="text-xl font-bold mb-6">
//           Login
//         </h1>

//         <button
//           onClick={handleLogin}
//           className="w-full bg-blue-600 text-white py-2 rounded-lg"
//         >
//           Login
//         </button>

//       </div>

//     </div>
//   );
// }



// "use client";

// import Image from "next/image";
// import { useRouter } from "next/navigation";

// export default function LoginPage() {

//   const router = useRouter();

//   function handleLogin() {
//     // Later you can add authentication here
//     router.push("/");
//   }

//   return (
//     <main className="h-screen w-screen flex flex-col lg:flex-row">

//       {/* LEFT SIDE */}
//       <section className="w-full lg:w-1/2 bg-white flex items-center justify-center py-12 lg:py-0">
//         <div className="w-full max-w-md px-6">

//           {/* Logo + Heading */}
//           <div className="flex flex-col items-center justify-center text-center gap-2 mb-6">
//             <Image
//               src="/images/logo.svg"
//               alt="HCMatrix"
//               width={120}
//               height={120}
//             />
//             <h1 className="text-lg font-normal text-gray-700">
//               Sign in to manage your organization
//             </h1>
//           </div>

//           {/* Email */}
//           <div className="mt-6">
//             <label className="text-sm text-gray-600">Email Address</label>
//             <div className="relative mt-1">
//               <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
//                 ✉️
//               </span>
//               <input
//                 type="email"
//                 placeholder="you@company.com"
//                 className="w-full pl-10 pr-4 py-3 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//           </div>

//           {/* Password */}
//           <div className="mt-4">
//             <div className="flex justify-between items-center">
//               <label className="text-sm text-gray-600">Password</label>
//               <a
//                 href="#"
//                 className="text-sm text-blue-600 hover:underline"
//               >
//                 Forgot Password?
//               </a>
//             </div>
//             <div className="relative mt-1">
//               <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
//                 🔒
//               </span>
//               <input
//                 type="password"
//                 placeholder="••••••••"
//                 className="w-full pl-10 pr-4 py-3 border border-gray-100 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//           </div>

//           {/* Sign In */}
//           <button
//             onClick={handleLogin}
//             className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition"
//           >
//             Sign In
//           </button>

//           {/* Divider */}
//           <div className="flex items-center gap-4 my-6">
//             <div className="flex-1 h-px bg-gray-200" />
//             <span className="text-sm text-gray-400">Or continue with</span>
//             <div className="flex-1 h-px bg-gray-200" />
//           </div>

//           {/* Google Login */}
//           <button className="w-full border py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition">
//             <Image
//               src="/images/Icon.svg"
//               alt="Google"
//               width={20}
//               height={20}
//             />
//             <span className="text-sm font-medium">Login with Google</span>
//           </button>

//           {/* Footer */}
//           <p className="text-sm text-gray-500 mt-6 text-center">
//             Don’t have an account?{" "}
//             <span className="text-blue-600">
//               Contact your administrator
//             </span>
//           </p>

//         </div>
//       </section>

//       {/* RIGHT SIDE */}
//       <section className="w-full lg:w-1/2 relative hidden lg:block">
//         <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700" />

//         <Image
//           src="/images/login-bg.svg"
//           alt=""
//           fill
//         />

//         <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 sm:px-12 lg:px-16 text-white">
//           <h2 className="text-[28px] sm:text-[32px] lg:text-[36px] font-bold leading-tight mb-4">
//             Welcome to the future of HR management
//           </h2>

//           <p className="text-[16px] sm:text-[18px] lg:text-[20px] font-normal mb-10 max-w-full sm:max-w-lg lg:max-w-xl">
//             Streamline your workforce operations with powerful tools designed for modern HR professionals.
//           </p>

//           <div className="w-full max-w-full sm:max-w-md bg-white/15 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-lg">
//             <h4 className="font-semibold mb-2 flex items-center justify-center gap-2">
//               💡 HR Tip of the Day
//             </h4>
//             <p className="text-sm text-blue-100 leading-relaxed">
//               Tip: Schedule regular one-on-ones to boost employee engagement by 40%.
//             </p>
//           </div>
//         </div>
//       </section>

//     </main>
//   );
// }