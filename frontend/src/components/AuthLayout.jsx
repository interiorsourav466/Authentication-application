import logo from "../assets/logo.jpeg";

function AuthLayout({ children }) {
  return (
    <main
      className="
      h-screen
      bg-[#fbf8f7]
      relative
      overflow-hidden
      flex
      items-center
      justify-center
      "
    >
      <div
        className="
        absolute
        -top-36
        -left-28
        w-80
        h-80
        rounded-full
        bg-[#c00065]
        "
      />

      <div
        className="
        absolute
        -bottom-32
        -left-20
        w-72
        h-72
        rounded-full
        bg-green-100
        "
      />

      <div
        className="
        absolute
        -bottom-32
        -right-20
        w-80
        h-80
        rounded-full
        bg-orange-100
        "
      />

      <section
        className="
        relative
        z-10
        flex
        items-center
        justify-center
        gap-32
        w-full
        "
      >
        {/* LEFT */}

        <div
          className="
          w-[520px]
          flex
          flex-col
          items-center
          text-center
          "
        >
          <img
            src={logo}
            className="
            w-[200px]
            mb-6
            "
          />

          <h1
            className="
            text-[21px]
            font-bold
            "
          >
            Your health. Your community. Your journey.
          </h1>

          <p
            className="
            mt-6
            text-gray-500
            text-[15px]
            leading-7
            "
          >
            Sign in to access personalized health insights,
            <br />
            wellness tips and a better lifestyle.
          </p>
        </div>

        {/* CARD */}

        <div
          className="
          w-[370px]

          bg-white

          border
          border-[#d40070]

          rounded-xl

          shadow-xl

          px-8
          py-6
          "
        >
          {children}
        </div>
      </section>
    </main>
  );
}

export default AuthLayout;
