import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <p className="text-center text-gray-600 dark:text-gray-400">
          {t("footer")}
        </p>
      </div>
    </footer>
  );
}
export default Footer;