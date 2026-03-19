import style from "./Profile.module.css";

const Profile = ({
  name,
  tag,
  location,
  image,
  stats: { followers, views, likes },
}) => {
  return (
    <div className={style.container}>
      <div className={style.user}>
        <img className={style.image} src={image} alt={tag} />
        <p className={style.name}>{name}</p>
        <p className={style.tag}>@{tag}</p>
        <p className={style.location}>{location}</p>
      </div>

      <ul className={style.list}>
        <li className={style.item}>
          <span>Followers</span>
          <span className={style.stats}>{followers}</span>
        </li>
        <li className={style.item}>
          <span>Views</span>
          <span className={style.stats}>{views}</span>
        </li>
        <li className={style.item}>
          <span>Likes</span>
          <span className={style.stats}>{likes}</span>
        </li>
      </ul>
    </div>
  );
};

export default Profile;
