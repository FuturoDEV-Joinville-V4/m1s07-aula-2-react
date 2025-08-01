import { Badge } from './Badge'

export function ArticlesPremium({ isPremium }) {
  // if/else 🆗
  // ternário
  // lógico
  const plan = isPremium ? "PRO" : "FREE";

  // if(isPremium) { // if/else
  //     return (
  //     <div>
  //         <h3>Artigos recents <span>{plan}</span></h3>
  //         <ul>
  //             <li>Lorem ipsum dolor sit.</li>
  //             <li>Lorem ipsum dolor sit.</li>
  //         </ul>
  //     </div>

  //     )
  // }

  return (
    <div>
      <h3>
        Artigos recents {isPremium && <Badge variant="danger">{plan}</Badge>}
        
      </h3>
      <ul>
        <li>Lorem ipsum dolor sit.</li>
        <li>Lorem ipsum dolor sit.</li>
      </ul>
    </div>
  );
}
