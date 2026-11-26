# types of data fetching :

## data on demand :

    autocompletes , dynamic forms , search expreiences , the fetch of this data is usually triggerd in scallbacks

## **initial data** :

    fetch before compenent ends up on the screeen , as soon as possible , usually happens in useEfect

# Request watefalls:

a performance issue when multiple fetch requests / API calls are chained togather and executed one after another

## Why Do Fetch Waterfalls Happen?

parent component fetches data -> child component relies on that data ,
so it wont start it's fetch request / API call till the parent request is complete.
**fetch requests / API calls happen sequentially , and rely on the previous one to complete**

## Soloution to request waterfalls :

- if u have component B whose data depends on component A , u have to eat shit and have a waterfall , no react structure can fix it
- but if u have compoenents which could have independent data :
  _make sure they mount first , if they are high up in the tree(earlier than where data is diplayed) ,start them early (parent component,module level, route leader)_
  _each of them should show their own loading screen,and loadin and error state_

# what should we do when data fetching is done ?

# Race condition :

_the result depends on the request that arrives last not the last one that was sent_
example : request `A` fires , before `A` finishes , request `B` is sent too , if `A` is slower than `B` , page shows `B`'s data for a split second before showing `A`'s data (which is stale since user asked for `B`) and it stays on the screen, and if `B` is slower than `A` , `A` shows for a seccond before showing `B`'s state on the screen , even though `B` is the correct data `A` (a stale request) is shown first

<script>
    import './styles.css';
import { useState, useEffect } from 'react';

type Issue = {
  id: string;
  title: string;
  description: string;
  author: string;
};

const url1 = 'https://www.developerway.com/api/mocks/issues/1?delay=1000';
const url2 = 'https://www.developerway.com/api/mocks/issues/2?delay=4000';

const Page = ({ id }) => {
  const [data, setData] = useState({})
  const [loading, setLoading] = useState(false);
  const url = id === '1' ? url1 : url2;

  useEffect(() => {
    setLoading(true);
    fetch(url)
      .then((r) => r.json())
      .then((r) => {
        setData(r);
        console.log(r);
        setLoading(false);
      });
  }, [url]);

  if (!data.id || loading) return <>loading issue {id}</>;

  return (
    <div>
      <h1>My issue number {data.id}</h1>
      <h2>{data.title}</h2>
      <p>{data.description}</p>
    </div>
  );
};

const App = () => {
  const [page, setPage] = useState('1');

  return (
    <div className="App">
      <div className="container">
        <ul className="column">
          <li>
            <button className="button" disabled={page === '1'} onClick={() => setPage('1')}>
              Issue 1
            </button>
          </li>
          <li>
            <button className="button" disabled={page === '2'} onClick={() => setPage('2')}>
              Issue 2
            </button>
          </li>
        </ul>

        <Page id={page} />
      </div>
    </div>
  );
};

export default App;
</script>

_in this example same shit happens `APP` toggles the page state thus cuasing page's componet re-render with diffrent data ,if u set the page's state to `url1` and before it finishes click the button to toggles it's state to `url2` : if `url1` is slower `url2` , `url2` finishes first and in useEffect hook the internal page state is set to `url2` , then after `url1`'s request finishes in the useEffect the data is set to `url1` and it shows up onscreen (a stale state) whearas the page should show the last state that is asked for (`url2`), and if `issue1` finishes first ..._

# Fixing race conditions ->

## drop incorect result :

## drop previous result :

## cancel all previous requests :
