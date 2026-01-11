export default function Footer() {
    return (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 mt-auto">
            <div className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">GHABVA Shop</h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                            Интернет-магазин качественных товаров для вашего здоровья и красоты.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4">Контакты</h4>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li>Email: info@ghabva.shop</li>
                            <li>Телефон: +7 (999) 123-45-67</li>
                            <li>Время работы: Пн-Вс 9:00 - 21:00</li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-md font-semibold text-gray-900 dark:text-white mb-4">Информация</h4>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li>
                                <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                                    О нас
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                                    Доставка
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                                    Оплата
                                </a>
                            </li>
                            <li>
                                <a href="#" className="hover:text-gray-900 dark:hover:text-white transition-colors">
                                    Возврат
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-600 dark:text-gray-400">
                    <p>© 2024 GHABVA Shop. Все права защищены.</p>
                </div>
            </div>
        </footer>
    );
}