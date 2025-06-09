'use client'

import { useEffect, useState } from "react"
import '@/components/rickandmorty.css'

export default function Get() {
  const [post, setPost] = useState([]);
  const [info, setInfo] = useState({});
  const [page, setPage] = useState(1);
  const [name, setName] = useState('');
  const [status, setStatus] = useState('');
  const [species, setSpecies] = useState('');
  const [gender, setGender] = useState('');



  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character?page=${page}&name=${name}&status=${status}&species=${species}&gender=${gender}`
    )
      .then((res) => res.json())
      .then((data) => {
        console.log(data),
          setPost(data.results || []),
          setInfo(data.info || {})
      })
      .catch(() => setPost([]));
  }, [page, name, status, species, gender])

  const resetFilters = () => {
    setName('');
    setStatus('');
    setSpecies('');
    setGender('');
    setPage(1);
  };

  return (
    <>
      <div className="filter">
        <input
          type="text"
          placeholder="İsme göre ara"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="buttons">
          <button className={status === 'Alive' ? 'active' : ''} onClick={() => setStatus('Alive')}>Yaşıyor</button>
          <button className={status === 'Dead' ? 'active' : ''} onClick={() => setStatus('Dead')}>Ölü</button>
          <button className={status === 'unknown' ? 'active' : ''} onClick={() => setStatus('unknown')}>Bilinmiyor</button>
        </div>
        <div className="buttons">
          <button className={species === 'Human' ? 'active' : ''} onClick={() => setSpecies('Human')}>İnsan</button>
          <button className={species === 'Alien' ? 'active' : ''} onClick={() => setSpecies('Alien')}>Uzaylı</button>
          <button className={species === 'Humanoid' ? 'active' : ''} onClick={() => setSpecies('Humanoid')}>İnsansı</button>
        </div>
        <div className="buttons">
          <button className={gender === 'Male' ? 'active' : ''} onClick={() => setGender('Male')}>Erkek</button>
          <button className={gender === 'Female' ? 'active' : ''} onClick={() => setGender('Female')}>Kadın</button>
          <button className={gender === 'unknown' ? 'active' : ''} onClick={() => setGender('unknown')}>Bilinmiyor</button>
        </div>
        <button onClick={resetFilters} className="reset-btn">Filtreleri Sıfırla</button>
      </div>

      <div className="home">
        {post.length > 0 ? (post.map((x, i) => <div key={i} className="table">
          <img src={x.image}/>
          <div className="info">
            <h4>{x.name}</h4>
            <p>{x.status}</p>
            <p>{x.species}</p>
            <p>{x.gender}</p>
          </div>
        </div> )) : (<p>karakter bulunamadı</p>)}
      </div>
      <div className="pagination">
        {
          Array.from({ length: info.pages }).map((_, i) => (
            <button className={page === i + 1 ? 'active' : ''} key={i} onClick={() => setPage(i + 1)}>{i + 1}</button>
          ))
        }
      </div>
    </>
  )
}