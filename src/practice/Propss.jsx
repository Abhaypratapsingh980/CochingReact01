import Switch from './Switch'

const Propss = () => {
    const data = {
        id:1,
        firstName:'Abhay Pratap',
        lastName:'Singh',
        rollno: 2,
        clg:'BCB'
    }

    return (
        <>
            <Switch student={data} />
        </>
    )
}

export default Propss
