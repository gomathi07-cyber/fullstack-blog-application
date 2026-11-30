import {
  FaBookOpen,
  FaPenNib,
  FaUsers,
  FaSearch,
  FaLayerGroup,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaLock,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiCloudinary,
} from "react-icons/si";

export default function About() {
  const features = [
    {
      icon: <FaPenNib />,
      title: "Create Blog Posts",
      description:
        "Write and publish articles to share your ideas, knowledge, and experiences.",
    },
    {
      icon: <FaSearch />,
      title: "Discover Content",
      description:
        "Explore articles using search, categories, and sorting options.",
    },
    {
      icon: <FaUsers />,
      title: "User Accounts",
      description:
        "Create an account, sign in securely, and manage your profile.",
    },
    {
      icon: <FaLayerGroup />,
      title: "Manage Posts",
      description:
        "Create, edit, and delete your blog posts through your dashboard.",
    },
  ];

  const technologies = [
    {
      icon: <FaReact className="text-cyan-500" />,
      name: "React.js",
    },
    {
      icon: <SiTailwindcss className="text-cyan-400" />,
      name: "Tailwind CSS",
    },
    {
      icon: <FaNodeJs className="text-green-600" />,
      name: "Node.js",
    },
    {
      icon: <SiExpress />,
      name: "Express.js",
    },
    {
      icon: <SiMongodb className="text-green-600" />,
      name: "MongoDB",
    },
    {
      icon: <FaLock className="text-purple-500" />,
      name: "JWT",
    },
    {
      name: "Firebase",
      icon: <SiFirebase className="text-orange-500" />,
    },
    {
      name: "Cloudinary",
      icon: <SiCloudinary className="text-blue-500" />,
    },
    {
      icon: <FaGithub className="text-gray-800 dark:text-white" />,
      name: "GitHub",
    },
  ];

  return (
    <main className="min-h-screen bg-white dark:bg-gray-950">
      {/* Introduction */}
      <section className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-gray-900 dark:to-purple-950 px-5 py-16 sm:py-20">
        <div className="max-w-4xl mx-auto text-center">
          <FaBookOpen className="text-5xl text-purple-600 dark:text-purple-400 mx-auto mb-5" />

          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-5">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500">
              BlogSpace
            </span>
          </h1>

          <p className="text-lg text-gray-600 dark:text-gray-300 leading-8 max-w-3xl mx-auto">
            BlogSpace is a blogging platform where users can create, share, and
            discover interesting articles. It provides a simple space to express
            ideas and explore knowledge.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 dark:bg-gray-900 px-5 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-10">
            Our Features
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="p-6 rounded-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:shadow-md transition"
              >
                <div className="text-3xl text-purple-600 dark:text-purple-400 mb-4">
                  {feature.icon}
                </div>

                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400 leading-7">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technologies */}
      <section className="max-w-6xl mx-auto px-5 py-14 sm:py-16">
        <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-4">
          Technologies Used
        </h2>

        <p className="text-center text-gray-600 dark:text-gray-400 mb-10">
          BlogSpace is built using modern web development technologies.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:shadow-md transition"
            >
              <div className="text-4xl">{tech.icon}</div>

              <h3 className="font-semibold text-gray-800 dark:text-white">
                {tech.name}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
