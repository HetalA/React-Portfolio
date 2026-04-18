import { HStack, Box } from "@chakra-ui/react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faLinkedin,
  faTwitter,
  faMedium,
  faStackOverflow,
} from "@fortawesome/free-brands-svg-icons";

const socials = [
  { icon: faGithub,        url: "https://github.com" },
  { icon: faLinkedin,      url: "https://linkedin.com" },
  { icon: faTwitter,       url: "https://twitter.com" },
  { icon: faMedium,        url: "https://medium.com" },
  { icon: faStackOverflow, url: "https://stackoverflow.com" },
];

const internalLinks = [
    { label: "Projects",    href: "/#projects-section",  id: "projects-section"  },
    { label: "Contact Me",  href: "/#contactme-section", id: "contactme-section" },
  ];

  const handleClick = (e, id) => {
    e.preventDefault();
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      window.history.pushState(null, "", `/#${id}`);
    }
  };

const Header = () => {
  return (
    <Box
      as="header"
      bg="black"
      position="fixed"
      top={0}
      left={0}
      right={0}
      zIndex={100}
      px={8}
      py={4}
    >
      <nav>
        <HStack spacing={6}>
          {socials.map((social, index) => (
            <a
              key={index}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FontAwesomeIcon
                icon={social.icon}
                size="2x"
                color="white"
              />
            </a>
          ))}
        </HStack>
        <HStack spacing={8} justify="flex-end">
          {internalLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              onClick={(e) => handleClick(e, link.id)}
              style={{
                color: "white",
                textDecoration: "none",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              {link.label}
            </a>
          ))}
        </HStack>
      </nav>
    </Box>
  );
};

export default Header;