# Итоговый проект 

## Запуск проекта локально:

- `npm i` - установка зависимостей
- `npm run start:webpack`или `npm run start:esbuild` - запуск проекта

## Что сделано:

#### 1. Архитектура и структура. (4 балла) **DONE**

- [x] shared/ui только презентационные компоненты, без стора и API (2)
- [x] Изоляция фич по папкам, слои shared/, features/, pages/ соблюдены (1)
- [x] Устранены лишние prop-chains (1) - ReviewList, CartList

#### 2. Оптимизация рендеров. (4 балла) **DONE**

- [x] Profiler: найден hotspot и описан кратко (1)
- [x] Уместный React.memo (1.5)
- [x] Точечные useMemo/useCallback для тяжелых вычислений/колбэков в списках (1.5)

useCallback в features/CartCounter - handleCount()
useMemo в widgets/Header/useHeader - likeCount()
reactMemo - DeleteCartProductButton, CartItem, Card, SearchProduct, ProductLikeButton

#### 3. React.Portal (модалка, доступность) (3 балла) **DONE**

- [x] Портал работает, #modal-root добавлен, ESC/overlay обрабатываются (2)
- [x] Корректный фокус: установка при открытии, возврат на триггер (1)

#### 4. useRef. (2 балла) **DONE**

- [x] Хранение состояния между рендерами без лишних рендеров (1)
- [x] Автофокус/DOM-интеракция (1)

#### 5. Альтернативная сборка (esbuild/SWC/Vite). (2 балла) **DONE**

- [x] Рабочая сборка (1)
- [x] Сравнение с Webpack в README (время/размер, краткий вывод) (1)

#### 6. React 19 hooks (useActionState/useOptimistic). (3 балла) **DONE**

- [x] Реальный UX-кейс с одним из хуков (2)
- [x] Обработка ошибок/ресет/оптимистичность (1)

#### 7. README и демо — 2 балла

«Что сделано» + «Структура папок» (1)




## Структура папок:

app: App.tsx

pages: CartPage, FavouritesPage, HomePage, NotFoundPage, ProductPage, ProfilePage, SignInPage, SignUpPage

widgets: CardList, CartList, Footer, Header, ReviewList, SignInForm, SignUpForm

features: CartAmount, CartCounter, CartDelete, ProductCartCounter, ProductLike, SearchProducts, Sort

entities: ReviewForm

shared: api, assets, hooks, providers, store, types, utils, ui (ButtonBack, icons, LikeButton, Logo, Modal, Rating, Spinner)


## Profiler.

Hotspots: 

1) Header

![До](./images/header.png)


![После](./images/header2.png)


2) cartCounter 

![cartCounter](./images/cartCounter.png)

3) searchProducts

![searchProducts](./images/searchProducts.png)

4) productLikeButton

![productLikeButton](./images/productLikeButton.png)

## Сравнение Rsbuild с Webpack

Вывод: в ходе сравнения инструментов сборки было установлено, что esbuild показывает более высокую скорость сборки по сравнению с Webpack.

esbuild

![esbuild](./images/esbuild.png)

webpack

![webpack](./images/webpack.png)